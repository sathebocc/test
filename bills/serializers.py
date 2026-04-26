from rest_framework import serializers


class MeterInfoSerializer(serializers.Serializer):
    meter_number = serializers.CharField(max_length=100)
    bill_count = serializers.IntegerField()
    service_address = serializers.CharField(max_length=100)

    bill_coverage = serializers.ListField(child=serializers.CharField(max_length=100))
    service_class = serializers.CharField(max_length=100)
    service_tariff = serializers.CharField(max_length=255)
    meter_uid = serializers.IntegerField()
    # calculated_value = serializers.FloatField()



class ConsumptionSerializer(serializers.Serializer):
    id = serializers.CharField()
    data = serializers.ListField(child=serializers.DictField())


class EnergyDataDaySerializer(serializers.Serializer):
    value = serializers.FloatField()
    day = serializers.CharField()



class EnergyDataSerializer(serializers.Serializer):
    month_name = serializers.CharField()
    reading_net_kwh = serializers.FloatField()


from rest_framework import serializers

class HourlyMaxKWSerializer(serializers.Serializer):
    hour = serializers.IntegerField()
    reading_max_kw = serializers.FloatField()


class HolidayReadingSerializer(serializers.Serializer):
    holiday_name = serializers.CharField(max_length=100)
    reading_net_kwh = serializers.IntegerField()
        

class MonthlyBillSerializer(serializers.Serializer):
    kwh = serializers.IntegerField()
    cost = serializers.IntegerField()
    reading_start_date = serializers.DateTimeField()
    reading_end_date = serializers.DateTimeField()
    # perkwh = serializers.FloatField()
    file = serializers.URLField(required=False)
    
    
class CalendarizedSerializer(serializers.Serializer):
    year_month = serializers.CharField()
    reading_net_kwh = serializers.IntegerField()