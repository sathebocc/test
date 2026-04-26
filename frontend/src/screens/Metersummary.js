import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Typography, ThemeProvider, CircularProgress, Box } from '@mui/material';
import { useSelector } from "react-redux";

import NetKwhHeatmap from '../components/Heatmap';
import Card1 from '../components/Card1';
import theme from '../components/Theme';
import DurationSelector from '../DurationSelector';
import DynamicTab from '../components/Dynamictab';
import LineChart from '../components/Linechart';
import HorizontalBarChart from '../components/HorizontalBarChart';
import StaticTable from '../components/Tablestatic';
import BarChart from '../components/Barchart';


function MeterSummary() {
  const { meter_uid, uid } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [value, setValue] = useState('1');

  const sampleData = [
    { month: "Jan", value: 30 },
    { month: "Feb", value: 45 },
    { month: "Mar", value: 60 },
    { month: "Apr", value: 20 },
  ];
  

  const selectedDuration = useSelector(
    (state) => state.duration.selectedDuration
  );

  const { startDate, endDate } = useSelector(
    (state) => state.dateRange
  );

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    let url = `http://127.0.0.1:8000/bills/meter-detail/${meter_uid}/`;

    const params = new URLSearchParams();

    if (selectedDuration) {
      params.append("duration", selectedDuration);
    }

    if (startDate && endDate) {
      params.append("start_date", startDate);
      params.append("end_date", endDate);
    }

    if (params.toString()) {
      url += `?${params.toString()}`;
    }

    setLoading(true);

    fetch(url)
      .then(res => {
        if (!res.ok) throw new Error("API request failed");
        return res.json();
      })
      .then(result => {
        console.log("FULL API:", result);
        console.log("LDC DATA:", result.ldc_data); // ✅ DEBUG
        setData(result);
      })
      .catch(err => {
        console.error("Error fetching data:", err);
      })
      .finally(() => {
        setLoading(false);
      });

  }, [meter_uid, selectedDuration, startDate, endDate]);




  // ✅ Tabs
  const tabs = data
    ? [
        {
          label: 'Avg Hourly Usage',
          value: '1',
          component: (
            <div style={{ display: 'flex', gap: '20px' }}>
              <NetKwhHeatmap heatmapData={data.hmap_data} />
            </div>
          ),
        },
        {
          label: 'Load Curve',
          value: '2',
          // component: <Card1 items={data.serialized_lc} />,
          component:   <LineChart
          data={data.serialized_lc}
          xKey="hour"
          yKey="reading_max_kw"
        />
         
        },
        {
          label: 'Holiday Usage',
          value: '3',
          component: <HorizontalBarChart
          data={data.holiday_data}
          keys={['reading_net_kwh']}
          indexBy="holiday_name"
          axisBottomLegend="kWh Consumption"
          axisLeftLegend=""
          lines={[
            { xValue: data.weekend_avg_kwh, label: 'Weekend Avg kWh', color: 'blue' },
            { xValue: data.weekday_avg_kwh, label: 'Weekday Avg kWh', color: 'green' }
          ]}
        />,
        },

        {
            label: 'Utility Monthly Bills',
            value: '4',
            component: (
              <div>
              <BarChart
                    data={data.monthly_bill_serialized_data}
                    xKey="reading_start_date"

                    yKeys={['kwh',"cost" ]}
                  />
                {data?.monthly_bill_serialized_data?.length > 0 ? (
                  <StaticTable 
                    data={data.monthly_bill_serialized_data}
                    linkHeader="file"
                  />
                ) : (
                  <p>No billing data available</p>
                )}
              </div>
            ),
          },
          {
            label: 'Calendarized data',
            value: '6',
            component: (
              <div>
              <BarChart
                    data={data.calendar_data}
                    xKey="year_month"

                    yKeys={['reading_net_kwh' ]}
                  />
              </div>
            ),
          },
      ]
    : [];

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ m: 2, position: 'relative' }}>

        {/* Back */}
        <Box mb={2}>
          <Typography
            sx={{ cursor: 'pointer', color: 'blue' }}
            onClick={() => navigate(`/bills-summary/${uid}`)}
          >
            ← Back
          </Typography>
        </Box>

        {/* Controls */}
        <Box mb={2}>
          <DurationSelector />
        </Box>

        {/* Loader */}
        {loading && (
          <Box
            position="absolute"
            top="50%"
            left="50%"
            sx={{ transform: 'translate(-50%, -50%)' }}
          >
            <CircularProgress />
          </Box>
        )}

        {/* Content */}
        {data && (
          <>
            {/* Top Cards */}
            <Box
              sx={{
                display: 'flex',
                gap: 3,
                mb: 2,
                opacity: loading ? 0.5 : 1
              }}
            >
              <Card1 items={data.items1} widthGiven={375} />
              <Card1 items={data.items2} widthGiven={775} />
            </Box>

            {/* Tabs */}
            <DynamicTab
              tabs={tabs}
              value={value}
              handleChange={handleChange}
            />
          </>
        )}

      </Box>
    </ThemeProvider>
  );
}

export default MeterSummary;