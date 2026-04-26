from django.urls import path 
from . import views 
from .views import StudentListCreate, StudentDetail


urlpatterns = [
    path('home/',views.Home, name = "home"),
    path('', views.About, name = "about"),
    path('products/', views.product_list, name='product_list'),
    path('hello/', views.hello, name = "hello"),
    path('students/', StudentListCreate.as_view()),
    path('students/<int:pk>/', StudentDetail.as_view()),
    path('auth/', views.authorization_summary, name = "auth"),




]