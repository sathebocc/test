from rest_framework import serializers
from django.contrib.auth.models import User


class AuthorizationSerializer(serializers.Serializer):
    number = serializers.IntegerField()
    customer_email = serializers.EmailField()
    # nickname = serializers.CharField(max_length=100)
    # customer_name = serializers.CharField(max_length=100)
    utility = serializers.CharField(max_length=100)
    uid = serializers.CharField(max_length=100)
    status = serializers.CharField(max_length=1000)
    
    
    
class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['username']
        
        
class UserRegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ['username', 'email', 'password']

    def create(self, validated_data):
        user = User(
            username=validated_data['username'],
            email=validated_data['email']
        )
        user.set_password(validated_data['password'])
        user.save()
        return user