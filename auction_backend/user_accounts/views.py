import email
from email import message
from django.shortcuts import render
from rest_framework import generics
from .models import CustomUserModel
from .serializers import UserRegisterSerializer
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.contrib.auth import authenticate
from rest_framework_simplejwt.tokens import RefreshToken

# Create your views here.

class UserRegisterationView(APIView):
     def post(self,request):
         serializer = UserRegisterSerializer(data=request.data)
         if serializer.is_valid():
              serializer.save()
              return Response({'message':'Successfully Registerd!','data':serializer.data},status=status.HTTP_201_CREATED)
         return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)


class LoginApiView(APIView):
     def post(self,request):
          email = request.data.get('email')
          password = request.data.get('password')

          if not email or not password:
               return Response({'error':'Email and password are required.'},status=status.HTTP_400_BAD_REQUEST)
          
          user = authenticate(request,email=email,password=password)
          if user is  None:
               return Response({'error':'Invalid credentials!'},status=status.HTTP_400_BAD_REQUEST)
          
          refresh = RefreshToken.for_user(user=user)
          response = Response()

          response.set_cookie{
              
          }

          return Response(
               {
                    'message':'Login successfull!',
                    'access':str(refresh.access_token),
                    'refresh':str(refresh),
                     'user':{
                          'email':user.email,
                          'full_name':user.get_full_name()

                     }
                     
               },
               status=status.HTTP_200_OK
          )

     

