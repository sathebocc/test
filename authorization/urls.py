from django.urls import path 
from . import views 
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

from .views import CustomTokenObtainPairView, CustomTokenRefreshView


urlpatterns = [
    path('authorization-summary/',views.authorization_summary, name = "authorization-summary"),
    path('read/', views.read_mongodb),
    path('refresh/', views.refresh_authorization),
    path('lru/', views.lru_view),
    
    path('api/token/refresh/', CustomTokenRefreshView.as_view(), name='token_refresh'),
    path('login/', CustomTokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('logout/', views.logout),
    path('register/', views.register),
    path('authenticated/', views.is_logged_in),
    
]