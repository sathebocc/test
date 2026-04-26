from datetime import datetime
import json
import requests

from django.conf import settings
from django.http import JsonResponse

from rest_framework.decorators import api_view
from rest_framework.response import Response

from pymongo import MongoClient
from bson.json_util import dumps

from .serializers import AuthorizationSerializer, UserSerializer, UserRegisterSerializer
from functools import lru_cache



from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny

from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from rest_framework_simplejwt.token_blacklist.models import BlacklistedToken, OutstandingToken
from django.conf import settings


@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):
    serializer = UserRegisterSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    return Response(serializer.errors)

class CustomTokenObtainPairView(TokenObtainPairView):
    def post(self, request, *args, **kwargs):
        try:
            response = super().post(request, *args, **kwargs)
            tokens = response.data

            access_token = tokens['access']
            refresh_token = tokens['refresh']

            seriliazer = UserSerializer(request.user, many=False)

            res = Response()

            res.data = {'success':True}

            res.set_cookie(
                key='access_token',
                value=str(access_token),
                httponly=True,
                secure=True,
                samesite='None',
                path='/'
            )

            res.set_cookie(
                key='refresh_token',
                value=str(refresh_token),
                httponly=True,
                secure=True,
                samesite='None',
                path='/'
            )
            res.data.update(tokens)
            return res
        
        except Exception as e:
            print(e)
            return Response({'success':False})
        
class CustomTokenRefreshView(TokenRefreshView):
    def post(self, request, *args, **kwargs):
        try:
            refresh_token = request.COOKIES.get('refresh_token')

            request.data['refresh'] = refresh_token

            response = super().post(request, *args, **kwargs)
            
            tokens = response.data
            access_token = tokens['access']

            res = Response()

            res.data = {'refreshed': True}

            res.set_cookie(
                key='access_token',
                value=access_token,
                httponly=True,
                secure=False,
                samesite='None',
                path='/'
            )
            return res

        except Exception as e:
            print(e)
            return Response({'refreshed': False})
        
        
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def logout(request):

    try:

        res = Response()
        res.data = {'success':True}
        res.delete_cookie('access_token', path='/', samesite='None')
        res.delete_cookie('refresh_token', path='/', samesite='None')

        return res

    except Exception as e:
        print(e)
        return Response({'success':False})
    
    
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def is_logged_in(request):
    serializer = UserSerializer(request.user, many=False)
    return Response(serializer.data)

####### VIEWS FOR PANDAS ########
from authorization.authentication import CookiesJWTAuthentication
from rest_framework.decorators import api_view, permission_classes, authentication_classes

@lru_cache(maxsize=128)
def get_api_data(url):
    return requests.get(url).json()

@api_view(["GET"])
# @permission_classes([AllowAny])
@permission_classes([IsAuthenticated])

def lru_view(request):
    
  
    initialUrl = "https://utilityapi.com/api/v2/intervals?access_token=2d9f47920da7431db1f5666e65107b0b&meters=2017950"

    data = get_api_data(initialUrl)  # ✅ cached

    def sum_kwh(data):
        total_kwh = 0

        for interval in data.get("intervals", []):
            for reading in interval.get("readings", []):
                kwh = reading.get("kwh", 0)
                if kwh is not None:
                    total_kwh += kwh

        return total_kwh

    total = sum_kwh(data)

    return Response({"total": total})


# -------------------------------
# Fetch from UtilityAPI directly
# -------------------------------
@api_view(["GET"])
# @permission_classes([IsAuthenticated])

def authorization_summary(request):

    url = f"https://utilityapi.com/api/v2/authorizations?access_token={settings.ACCESS_TOKEN}"
    response = get_api_data(url)
    # response = requests.get(url)

    if response.status_code != 200:
        return Response({"error": "Failed to fetch data"}, status=400)

    data = response.json()

    combined_data = []
    number = 1

    for auth in data.get("authorizations", []):
        if auth.get("status") != "errored":
            combined_data.append({
                "number": number,
                "customer_email": auth.get("customer_email"),
                "utility": auth.get("utility"),
                "uid": auth.get("uid"),
                "status": auth.get("status"),
            })
            number += 1

    serialized_data = AuthorizationSerializer(combined_data, many=True)

    return Response({
        # "serialized_data": serialized_data.data,
        "serialized_data": combined_data,

    })


from rest_framework.decorators import api_view

# -------------------------------
# Read from MongoDB
# -------------------------------
@api_view(["GET"])
def read_mongodb(request):

    client = MongoClient(settings.MONGO_DB_URI)
    db = client["test1"]
    collection = db["collection2"]

    doc = collection.find_one({"authorizations": {"$exists": True}})

    data = json.loads(dumps(doc))

    combined_data = []
    number = 1

    for auth in data.get("authorizations", []):
        if auth.get("status") != "errored":
            combined_data.append({
                "number": number,
                "customer_email": auth.get("customer_email"),
                "utility": auth.get("utility"),
                "uid": auth.get("uid"),
                "status": auth.get("status"),
            })
            number += 1
        
    serialized_data = AuthorizationSerializer(combined_data, many=True)

    refresh_timestamp = data.get("timestamp")  

    return Response({
        "timestamp": refresh_timestamp,

        "serialized_data": serialized_data.data
    })


# -------------------------------
# Refresh MongoDB (Delete + Insert)
# -------------------------------
from pymongo import MongoClient
from django.conf import settings
from django.http import JsonResponse
from datetime import datetime

def refresh_authorization(request):
    try:
        client = MongoClient(settings.MONGO_DB_URI)
        db = client["test1"]
        collection = db["collection2"]

        # Delete all documents
        collection.delete_many({})

        # Fetch fresh data
        url = f"https://utilityapi.com/api/v2/authorizations?access_token={settings.ACCESS_TOKEN}"
        data = get_api_data(url)

        # Handle failure
        if not data:
            return JsonResponse({
                "status": "error",
                "message": "Failed to fetch data from UtilityAPI"
            })

        # Add timestamp
        data["timestamp"] = datetime.now().isoformat()

        # Insert into MongoDB
        collection.insert_one(data)

        return JsonResponse({
            "status": "success",
            "message": f'UAPI Authorization JSON refreshed at {data["timestamp"]}'
        })

    except Exception as e:
        return JsonResponse({
            "status": "error",
            "message": str(e)
        })