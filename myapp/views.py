from django.shortcuts import render
from django.http import HttpResponse
# myapp/views.py
from django.shortcuts import render
from .models import Product
from rest_framework.decorators import api_view
from rest_framework.response import Response


def Home(request):
    return HttpResponse("Jai Bhairavi Devi - View and App is working")


def About(request):
    return HttpResponse("Testing if this lands as a Home page")

# def product_list(request):
#     products = Product.objects.all()
#     return render(request, "products.html", {"products": products})


from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Product
from .serializers import ProductSerializer


@api_view(['GET'])
def product_list(request):
    products = Product.objects.all()
    serializer = ProductSerializer(products, many=True)
    return Response({"products": serializer.data})

@api_view(['GET'])
def hello(request):
    return Response({"message": "Hello from Django backend! -- Sathy  "})




from rest_framework.generics import ListCreateAPIView, RetrieveUpdateDestroyAPIView
from .models import Student
from .serializers import StudentSerializer

class StudentListCreate(ListCreateAPIView):
    queryset = Student.objects.all()
    serializer_class = StudentSerializer

class StudentDetail(RetrieveUpdateDestroyAPIView):
    queryset = Student.objects.all()
    serializer_class = StudentSerializer


import requests
import pandas as pd
from concurrent.futures import ThreadPoolExecutor
from rest_framework.decorators import api_view
from rest_framework.response import Response

@api_view(['GET'])
def authorization_summary(request):
    # Function to get authorization data
    def get_authorizations():
        url = 'https://utilityapi.com/api/v2/authorizations?access_token=2d9f47920da7431db1f5666e65107b0b'
        response = requests.get(url)
        return response.json()['authorizations']

    # Function to get customer data for a given UID
    def get_customer_data(uid):
        url = f'https://utilityapi.com/api/v2/authorizations/{uid}?include=meters&access_token=2d9f47920da7431db1f5666e65107b0b'
        response = requests.get(url)
        return response.json()

    # Get all authorizations
    authorizations = get_authorizations()

    # Filter out errored authorizations
    uid_list = [auth['uid'] for auth in authorizations if auth['status'] != "errored"]

    # Fetch customer data concurrently
    with ThreadPoolExecutor() as executor:
        customerdata_list = list(executor.map(get_customer_data, uid_list))

    # Process customer data
    combined_data = []
    for data in customerdata_list:
        if 'meters' in data and 'meters' in data['meters']:
            for meter in data['meters']['meters']:
                if 'base' in meter and 'meter_numbers' in meter['base']:
                    for meter_number in meter['base']['meter_numbers']:
                        combined_data.append({
                            "Customer Name": data["nickname"],
                            # "Customer Signature": data["customer_signature"]["full_name"],
                            "is_archived": data["is_archived"],
                            "Meter Number": meter_number,
                            "Service Class": meter['base']['service_class'],
                            "Bill Coverage": meter['bill_coverage'],
                            "Interval Count": meter['interval_count'],
                            "Is activated": meter['is_activated'],
                        })

    # Create DataFrame and filter interval counts
    df = pd.DataFrame(combined_data)
    electric_meter_count = df[df['Interval Count'] > 0]['Meter Number'].nunique()

    # data_records = df.to_dict(orient="records")


    data = {
        'electric_meter_count': electric_meter_count,
    }

    return Response(data)

