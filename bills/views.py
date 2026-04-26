import pandas as pd
import requests

from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .serializers import MeterInfoSerializer, ConsumptionSerializer, HourlyMaxKWSerializer


from functools import lru_cache

from functools import lru_cache
import requests

@lru_cache(maxsize=128)
def get_api_data(url):
    print("API CALLED 🚨")
    response = requests.get(url)
    
    if response.status_code == 200:
        return response.json()
    return {}

from django.conf import settings

@api_view(["GET"])
def bill_detail(request, uid):

        url = f"https://utilityapi.com/api/v2/meters?authorizations={uid}&access_token=2d9f47920da7431db1f5666e65107b0b"

  
        data = get_api_data(url)

        meter_data = []

        # Loop through the meters and extract the required information
        for meter in data["meters"]:
            if "meter_numbers" in meter["base"] and meter["base"]["meter_numbers"]:
                meter_info = {
                    "meter_number": meter["base"]["meter_numbers"][
                        0
                    ],  # Get the first value from the list
                    "bill_count": meter["interval_count"],
                    "bill_coverage": (
                        meter["bill_coverage"][0] if meter["bill_coverage"] else []
                    ),
                    "service_class": meter["base"]["service_class"],
                    "service_address": meter["base"]["service_address"],
        
                    "billing_contact": meter["base"]["billing_contact"],
                    "service_tariff": meter["base"]["service_tariff"],
                    "meter_uid": meter["uid"],
                }

                meter_data.append(meter_info)

            # Create a DataFrame from the list
        df = pd.DataFrame(meter_data)
        print(df.head(5))
        df = df.sort_values(by=["bill_count"], ascending=[False])
        # df = df[df['bill_count'] > 0]
        # df['calculated_value'] = df['meter_uid'].apply(calculate_value)
        # df = df.sort_values(by=['calculated_value'], ascending=[False])

        # Filter the DataFrame to include only rows where 'service_class' contains the keyword "electric"
        electric_meter_count = df[
            df["service_class"].str.contains("electric", case=False, na=False)
        ]

        # Get the number of unique values in the 'meter_number' column
        unique_electric_meter_count = electric_meter_count["meter_number"].nunique()

        electric_meter_count = df[
            df["service_class"].str.contains("electric", case=False, na=False)
        ]

        # Get the number of unique values in the 'meter_number' column
        unique_electric_meter_count = electric_meter_count["meter_number"].nunique()

        # Filter the DataFrame to include only rows where 'service_class' contains the keyword "gas"
        gas_meter_count = df[
            df["service_class"].str.contains("gas", case=False, na=False)
        ]

        # Get the number of unique values in the 'meter_number' column
        unique_gas_meter_count = gas_meter_count["meter_number"].nunique()


        df = df.to_dict(orient="records")
        serialized_meter_data = MeterInfoSerializer(df, many=True)
        
        # print(serialized_meter_data.data)

        data = {
            "uid": uid,
            "details": f"Details for authorization with nickname {uid}",
            "serialized_data": serialized_meter_data.data,
            "electric_meter_count": unique_electric_meter_count,
            "gas_meter_count": unique_gas_meter_count,
        }
        return Response(data)


from .serializers import EnergyDataDaySerializer, ConsumptionSerializer, EnergyDataSerializer, HolidayReadingSerializer,MonthlyBillSerializer, CalendarizedSerializer

@api_view(["GET"])
def meter_detail(request, meter_uid):

    print("View is called {meter_uid}")

    duration = request.GET.get("duration")
    start_date = request.GET.get("start_date")
    end_date = request.GET.get("end_date")

    print("Duration:", duration)
    print("Start:", start_date)
    print("End:", end_date)

    url = f"https://utilityapi.com/api/v2/intervals?access_token=2d9f47920da7431db1f5666e65107b0b&meters={meter_uid}"
    meterData = get_api_data(url)

  
    # service_class = meterData["intervals"][0]["base"]["service_class"]
    service_address = meterData["intervals"][0]["base"]["service_address"]
    meter_number = meterData["intervals"][0]["base"]["meter_numbers"][0]

    organized_data = {"intervals": []}

    for interval in meterData.get("intervals", []):
        readings = interval.get("readings", [])
        if not readings:
            continue

        organized_interval = {
            "start_date": readings[0]["start"],
            "end_date": readings[-1]["end"],
            "readings": [],
        }

        for reading in readings:
            organized_reading = {
                "start_date": reading["start"],
                "end_date": reading["end"],
                "net_kwh": (
                    reading["datapoints"][0]["value"]
                    if reading["datapoints"] and len(reading["datapoints"]) > 0
                    else None
                ),
                "max_kw": (
                    reading["datapoints"][1]["value"]
                    if reading["datapoints"] and len(reading["datapoints"]) > 1
                    else None
                ),
            }
            organized_interval["readings"].append(organized_reading)

        organized_data["intervals"].append(organized_interval)

    df = pd.json_normalize(
        organized_data["intervals"],
        "readings",
        meta=["start_date", "end_date"],
        record_prefix="reading_",
    )

    df["reading_start_date"] = pd.to_datetime(
        df["reading_start_date"], errors="coerce", utc=True
    ).dt.tz_convert("America/Los_Angeles")
    df["reading_end_date"] = pd.to_datetime(
        df["reading_end_date"], errors="coerce", utc=True
    ).dt.tz_convert("America/Los_Angeles")
    df["month"] = df["reading_start_date"].dt.month
    df["day"] = df["reading_start_date"].dt.day_name()
    df["date"] = df["reading_start_date"].dt.date
    df["hour"] = df["reading_start_date"].dt.hour
    df["minutes"] = df["reading_start_date"].dt.minute

    print(df.head(5))

    # ---------------- FILTER LOGIC ---------------- #

    endDate = df["reading_start_date"].max() 

    if duration == "1 month":
        startDate = df["reading_start_date"].max() - pd.Timedelta(days=30)

    elif duration == "3 month":
        startDate = df["reading_start_date"].max() - pd.Timedelta(days=90)

    elif duration == "6 month":
        startDate = df["reading_start_date"].max() - pd.Timedelta(days=183)

    elif duration == "12 month":
        startDate = df["reading_start_date"].max() - pd.Timedelta(days=365)

    elif duration == "24 month":
        startDate = df["reading_start_date"].max() - pd.Timedelta(days=730)

    # print(startDate)

    df = df[
                (df["reading_start_date"] >= startDate) &
                (df["reading_start_date"] <= endDate)
            ]

    endDateAfterFilter = df["reading_start_date"].max().strftime("%B %d %Y")
    startDateAfterFilter = df["reading_start_date"].min().strftime("%B %d %Y")

    df["reading_net_kwh"].sum()
# --------------------------------------------- #
    # print(df.tail(5)    
    df_calendar = df.copy()
    
    
    
    
    lc_df = df.copy()
    df_slope = df.copy()
    filtered_df = df.copy()
    df_hmap = filtered_df.copy()
    df_business = df.copy()
    df_weekend = df.copy()
    df_weekday = df.copy()

    filtered_df.set_index("date", inplace=True)
    filtered_df.index = pd.to_datetime(filtered_df.index)

    df_day = filtered_df.sort_values(by="date", ascending=True)
    df_day = df_day.resample("D")["reading_net_kwh"].sum().reset_index()
    df_day = df_day.sort_values(by="date", ascending=False)
    df_day["month"] = df_day["date"].dt.month
    df_day["date"] = df_day["date"].dt.date
    df_day.rename(columns={"reading_net_kwh": "value"}, inplace=True)
    df_day.rename(columns={"date": "day"}, inplace=True)
    # df_day.to_csv("hmap1.csv")
    # print("file completed")
    data_day = df_day.to_dict(orient="records")

    serialized_data_day = EnergyDataDaySerializer(data_day, many=True)

    df_hmap = df_hmap.groupby(["hour", "day"])["reading_net_kwh"].mean()
    df_hmap = df_hmap.reset_index()
    df_hmap = df_hmap.pivot(index="day", columns="hour", values="reading_net_kwh")
    df_hmap.reset_index(inplace=True)

    result_data1 = []
    for _, row in df_hmap.iterrows():
        result_data1.append(
            {
                "id": row["day"],
                "data": [
                    {"x": str(hour), "y": reading_net_kwh}
                    for hour, reading_net_kwh in zip(range(24), row[1:])
                ],
            }
        )

    hmap_data = ConsumptionSerializer(result_data1, many=True)

    # Resample by month and sum consumption
    filtered_df = filtered_df.resample("ME")["reading_net_kwh"].sum().reset_index()
    filtered_df["month"] = filtered_df["date"].dt.month
    filtered_df["month_name"] = filtered_df["date"].dt.strftime("%b %y")

    sum_value = f"{int(df['reading_net_kwh'].sum()):,}"
    max_value = df["reading_max_kw"].max()
    min_value = df["reading_max_kw"].min()
    min_date = df["reading_start_date"].min()
    max_date = df["reading_start_date"].max()

    data = filtered_df.to_dict(orient="records")
    serialized_data = EnergyDataSerializer(data, many=True)

    # df_business = df_business.groupby("date")["reading_net_kwh"].sum().reset_index()
    # business_days = pd.date_range(
    #     start=df_business["date"].min(), end=df_business["date"].max(), freq="B"
    # )
    # df_business["date"] = pd.to_datetime(df_business["date"])

    # df_business = df_business[df_business["date"].isin(business_days)]
    # # print(df_business.head(5))
    # df_business_avg = df_business["reading_net_kwh"].mean()

    df_weekend = df_weekend.groupby("date")["reading_net_kwh"].mean().reset_index()
    df_weekend["date"] = pd.to_datetime(df_weekend["date"])
    df_weekend = df_weekend[
        df_weekend["date"].dt.dayofweek.isin([5, 6])
    ]  # 5 is Saturday, 6 is Sunday
    df_weekend_avg = df_weekend["reading_net_kwh"].mean()
    
    df_weekday = df_weekday.groupby("date")["reading_net_kwh"].mean().reset_index()
    df_weekday["date"] = pd.to_datetime(df_weekday["date"])
    df_weekday = df_weekday[
        df_weekday["date"].dt.dayofweek.isin([0,1,2,3,4])
    ]  # 5 is Saturday, 6 is Sunday
    df_weekday_avg = df_weekday["reading_net_kwh"].mean()


    # print(df_weekday_avg, df_weekend_avg)
    weekend_load_ratio = round((df_weekend_avg / df_weekday_avg) * 100)
    
    
        
    #######     LOAD CURVE ##########

    hourly_max = (
    lc_df.groupby("hour")["reading_max_kw"]
      .max()
      .reset_index()
      .sort_values("hour")
            )
    
    lc = hourly_max.to_dict(orient="records")
    # print(lc)

    serialized_lc = HourlyMaxKWSerializer(lc, many=True)

    # print(serialized_lc)


    ############ HOLIDAY USAGE #############

    from pandas.tseries.holiday import USFederalHolidayCalendar 
    from pandas.tseries.offsets import CustomBusinessDay 
        # import pandas as pd 
        
    import holidays
    import calendar

    us_holidays = holidays.UnitedStates()

    holiday = CustomBusinessDay(calendar = USFederalHolidayCalendar())
    holidays = pd.to_datetime(USFederalHolidayCalendar().holidays(start=df['date'].min(), end=df['date'].max()))
        # holidays
        
    df['holiday_name'] = df['date'].apply(lambda date: us_holidays.get(date))
    df_holiday = df.dropna(subset=['holiday_name']).reset_index(drop=True)
    df_holiday = df[df['date'].isin(us_holidays)].reset_index()
    df_holiday["year"] = df_holiday["reading_start_date"].dt.year
    df_holiday["holiday_name"] = df_holiday["year"].astype(str) + " " + df_holiday["holiday_name"]

    df_holiday =df_holiday.groupby("holiday_name")["reading_net_kwh"].mean().reset_index()     
        # print(df_holiday.dtypes)
                
        
    holiday_data = df_holiday.to_dict(orient="records")
    holiday_data = HolidayReadingSerializer(holiday_data, many=True)
  
    ######### STEEPEST UP AND DOWN CALC ###########

    hourly_kwh = df_slope.groupby("hour")["reading_net_kwh"].mean()

    diff = hourly_kwh.diff()

    max_up_value = diff.max()
    max_up_hour = diff.idxmax()

    # Steepest downward slope
    max_down_value = diff.min()
    max_down_hour = diff.idxmin()

    print("Steepest Up:", max_up_hour, max_up_value)
    print("Steepest Down:", max_down_hour, max_down_value)


    ############# ********* #################

    df_calendar["reading_start_date"] = pd.to_datetime(
    df_calendar["reading_start_date"]
)

    df_calendar["year_month"] = (
        df_calendar["reading_start_date"].dt.to_period("M")
    )

    df_calendar = (
        df_calendar.groupby("year_month", as_index=False)["reading_net_kwh"]
        .sum()
    )

    df_calendar["year_month"] = (
        df_calendar["year_month"].dt.strftime("%Y %b")
    )

    print(df_calendar)
    
    calendar_data = df_calendar.to_dict(orient="records")
    calendar_data_serializer = CalendarizedSerializer(calendar_data, many=True)

            
            
     ########## BILL URL ##################       
            
    urlMonthlyBill= f"https://utilityapi.com/api/v2/bills?access_token=2d9f47920da7431db1f5666e65107b0b&meters={meter_uid}"
    monthlyBill = get_api_data(urlMonthlyBill)
    
    # print(monthlyBill)
    
    bill_data = []
    for data in monthlyBill["bills"]:
        bill_data.append({
            "kwh": data['base']['bill_total_volume'],
            "cost": data['base']['bill_total_cost'],
            "reading_start_date": data['base']['bill_start_date'],
            "reading_end_date": data['base']['bill_end_date'],
            "file": data['sources'][0]["raw_url"]
        })
        
    df_bills = pd.DataFrame(bill_data)
    df_bills["reading_start_date"] = pd.to_datetime(
    df_bills["reading_start_date"],
    utc=True,
    errors="coerce"   # optional: avoids crash on bad values
)    
    df_bills["reading_end_date"] = pd.to_datetime(
    df_bills["reading_end_date"],
    utc=True,
    errors="coerce"   # optional: avoids crash on bad values
) 
    endDate = df_bills["reading_start_date"].max()

    if duration == "1 month":
        startDate = endDate - pd.Timedelta(days=30)

    elif duration == "3 month":
        startDate = endDate - pd.Timedelta(days=90)

    elif duration == "6 month":
        startDate = endDate - pd.Timedelta(days=183)

    elif duration == "12 month":
        startDate = endDate - pd.Timedelta(days=365)

    elif duration == "24 month":
        startDate = endDate - pd.Timedelta(days=730)

    df_bills = df_bills[
        (df_bills["reading_start_date"] >= startDate) &
        (df_bills["reading_start_date"] <= endDate)
                       ]
    
    sum_cost = df_bills["cost"].sum()
    kwh_usage = df_bills["kwh"].sum()
    
    costperkwh = round((sum_cost/kwh_usage), 2)
    print(costperkwh)

    df_bills["perkwh"] = df_bills["cost"] / df_bills["kwh"]
    df_bills['reading_start_date'] = pd.to_datetime(df_bills['reading_start_date'], errors='coerce', utc=True).dt.strftime('%b %d %Y')
    df_bills['reading_end_date'] = pd.to_datetime(df_bills['reading_end_date'], errors='coerce', utc=True).dt.strftime('%b %d %Y')
    
    print(df_bills["reading_start_date"])
    
    monthly_bill_data = df_bills.to_dict(orient="records")
    monthly_bill_serializer = MonthlyBillSerializer(monthly_bill_data, many=True)


    ########## ********* ###############
    
    annual_cost_savings = 104 * (weekend_load_ratio - 0.40) * df_weekday_avg * costperkwh
    print(df_weekday_avg)

    ######### ********** #################
    items1 = [
        {"title": "Meter Number", "value": meter_number},
        {"title": "From" ,"value" : startDateAfterFilter },
        {"title": "To" ,"value" : endDateAfterFilter },
        {"title": "Sum kWh", "value": sum_value},
        {"title": "Max kW", "value": max_value},
        {"title": "Min kW", "value": min_value},
      
   ]
    
    items2 = [
        {"title": "Service Address" ,"value" : service_address },
        {"title": "$ per kWh" ,"value" : costperkwh },
        {"title": "Weekend Load Ratio", "value": weekend_load_ratio},
        {"title": "Steepest Up" ,"value" : max_up_hour },
        {"title": "Steepest Down" ,"value" : max_down_hour },
        {"title": "Annual $ Savings" ,"value" : annual_cost_savings },


   ]
    
    response_data = {
        "MeterUID": f"{meter_uid}",
        "Sum": sum_value,
        "Max": max_value,
        "Min": min_value,
        "Min_date": min_date,
        "Max_date": max_date,
        "serialized_data": serialized_data.data,
        "serialized_data_day": serialized_data_day.data,
        "hmap_data": hmap_data.data,
        "items1": items1,
        "items2": items2,
        "meter_number": meter_number,
        "service_address": service_address,
        "weekend_load_ratio": weekend_load_ratio,
        "annual_cost_savings" : annual_cost_savings,
        # "sample_data" : sample_data,
        "serialized_lc" :serialized_lc.data,
        "holiday_data" : holiday_data.data,
        "weekend_avg_kwh" : df_weekend_avg,
        "weekday_avg_kwh" : df_weekday_avg,
        "costperkwh" : costperkwh,
        "monthly_bill_serialized_data":  monthly_bill_serializer.data,
        "calendar_data" : calendar_data_serializer.data,


    }

    return Response(response_data)

# @api_view(["GET"])
# def bill_detail(request, meter_uid):

#     print("Bill Detail view is called")

#     duration = request.GET.get("duration")
#     start_date = request.GET.get("start_date")
#     end_date = request.GET.get("end_date")

#     print("Duration:", duration)
#     print("Start:", start_date)
#     print("End:", end_date)

#     url = f"https://utilityapi.com/api/v2/intervals?access_token=2d9f47920da7431db1f5666e65107b0b&meters={meter_uid}"
#     meterData = get_api_data(url)

  
#     # service_class = meterData["intervals"][0]["base"]["service_class"]
#     service_address = meterData["intervals"][0]["base"]["service_address"]
#     meter_number = meterData["intervals"][0]["base"]["meter_numbers"][0]

#     organized_data = {"intervals": []}

#     for interval in meterData.get("intervals", []):
#         readings = interval.get("readings", [])
#         if not readings:
#             continue

#         organized_interval = {
#             "start_date": readings[0]["start"],
#             "end_date": readings[-1]["end"],
#             "readings": [],
#         }

#         for reading in readings:
#             organized_reading = {
#                 "start_date": reading["start"],
#                 "end_date": reading["end"],
#                 "net_kwh": (
#                     reading["datapoints"][0]["value"]
#                     if reading["datapoints"] and len(reading["datapoints"]) > 0
#                     else None
#                 ),
#                 "max_kw": (
#                     reading["datapoints"][1]["value"]
#                     if reading["datapoints"] and len(reading["datapoints"]) > 1
#                     else None
#                 ),
#             }
#             organized_interval["readings"].append(organized_reading)

#         organized_data["intervals"].append(organized_interval)

#     df = pd.json_normalize(
#         organized_data["intervals"],
#         "readings",
#         meta=["start_date", "end_date"],
#         record_prefix="reading_",
#     )

#     df["reading_start_date"] = pd.to_datetime(
#         df["reading_start_date"], errors="coerce", utc=True
#     ).dt.tz_convert("America/Los_Angeles")
#     df["reading_end_date"] = pd.to_datetime(
#         df["reading_end_date"], errors="coerce", utc=True
#     ).dt.tz_convert("America/Los_Angeles")
#     df["month"] = df["reading_start_date"].dt.month
#     df["day"] = df["reading_start_date"].dt.day_name()
#     df["date"] = df["reading_start_date"].dt.date
#     df["hour"] = df["reading_start_date"].dt.hour
#     df["minutes"] = df["reading_start_date"].dt.minute

#     print(df.head(5))

#     # ---------------- FILTER LOGIC ---------------- #

#     # endDate = df["reading_start_date"].max() 

#     # if duration == "1 month":
#     #     startDate = df["reading_start_date"].max() - pd.Timedelta(days=30)

#     # elif duration == "3 month":
#     #     startDate = df["reading_start_date"].max() - pd.Timedelta(days=90)

#     # elif duration == "6 month":
#     #     startDate = df["reading_start_date"].max() - pd.Timedelta(days=183)

#     # elif duration == "12 month":
#     #     startDate = df["reading_start_date"].max() - pd.Timedelta(days=365)

#     # elif duration == "24 month":
#     #     startDate = df["reading_start_date"].max() - pd.Timedelta(days=730)

#     # print(startDate)

#     # df = df[
#     #             (df["reading_start_date"] >= startDate) &
#     #             (df["reading_start_date"] <= endDate)
#     #         ]

#     # endDateAfterFilter = df["reading_start_date"].max().strftime("%B %d %Y")
#     # startDateAfterFilter = df["reading_start_date"].min().strftime("%B %d %Y")

#     df['reading_start_date'] = pd.to_datetime(df['reading_start_date'])

#     df = df.set_index('reading_start_date')

#     hourly_df = df.resample('h')['reading_max_kw'].max().reset_index()

#     df["reading_net_kwh"].sum()

#     ldc_df = df["reading_max_kw"].sort_values(ascending=False).reset_index(drop=True)

#     ldc_df = pd.DataFrame({
#     "load_kw": ldc_df,
#     "percent_duration": (ldc_df.index + 1) / len(ldc_df) * 100
#         })

#     # Smooth it
#     ldc_df["smooth_kw"] = ldc_df["load_kw"].rolling(window=50, min_periods=1).mean()

#     ldc_df = ldc_df[["percent_duration", "smooth_kw"]]

#     ldc_data = ldc_df.to_dict(orient="records")
#     ldc_serialized = LDCSerializer(ldc_data, many=True)


#     import numpy as np

#     # Drop nulls
#     kw_series = df["reading_max_kw"].dropna()

#     # Create bins (adjust number as needed)
#     counts, bin_edges = np.histogram(kw_series, bins=20)

#     # Convert to chart format
#     histogram_data = [
#         {
#             "bin_start": float(bin_edges[i]),
#             "bin_end": float(bin_edges[i + 1]),
#             "count": int(counts[i]),
#         }
#         for i in range(len(counts))
#     ]

#     response_data = {
       
#         "Response": "Bill detail view is called",

#         # "histogram_data" : ldc_serialized.data,

#         # "ldc_data": ldc_serialized.data,

#     }

#     return Response(response_data)
