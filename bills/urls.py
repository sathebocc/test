from django.urls import path 
from . import views 


urlpatterns = [
path('bill-detail/<int:uid>/', views.bill_detail, name="bill-detail"),
path('meter-detail/<int:meter_uid>/', views.meter_detail, name="meter-detail"),

]