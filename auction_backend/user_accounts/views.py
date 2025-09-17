
from ast import Try
from base64 import urlsafe_b64encode
from email import message
from mailbox import Message
from django.conf import settings
from django.shortcuts import redirect, render
from rest_framework import generics
from .models import CustomUserModel
from .serializers import UserRegisterSerializer
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.contrib.auth import authenticate
from rest_framework_simplejwt.tokens import RefreshToken
from django.utils import timezone
from django.middleware import csrf
from rest_framework.permissions import IsAuthenticated, AllowAny
from .authentication import CustomAuthentication
from rest_framework_simplejwt.exceptions import TokenError
from django.contrib.sites.shortcuts import get_current_site
from django.utils.http import urlsafe_base64_encode,urlsafe_base64_decode
from django.contrib.auth.tokens import default_token_generator
from django.template.loader import render_to_string
from django.utils.encoding import force_bytes
from django.core.mail import EmailMessage
from django.contrib.auth import logout
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from rest_framework.authentication import CSRFCheck
from rest_framework import exceptions

# Create your views here.
def enforce_csrf(request):
    check = CSRFCheck(lambda req: None)
    check.process_request(request)
    reason = check.process_view(request, None, (), {})
    if reason:
        raise exceptions.PermissionDenied(f"CSRF Failed: {reason}")

def send_link(request,user,subject,template):
     current_site = get_current_site(request)
     mail_subject = subject
     message = render_to_string(template,{
          'user':user,
          'domain':current_site.domain,
          'uid':urlsafe_base64_encode(force_bytes(user.pk)),
          'token':default_token_generator.make_token(user),
          })
     to_email = user.email
     send_mail = EmailMessage(mail_subject,message,to=[to_email])
     send_mail.send()




class UserRegisterationView(APIView):
     def post(self,request):
         serializer = UserRegisterSerializer(data=request.data)
         if serializer.is_valid():
              user = serializer.save()
              subject = 'Please activate your account'
              template = 'user_accounts/account_varification_email.html'
              send_link(request,user,subject,template)
              return Response({'message':'please check your email to activate your account','data':serializer.data},status=status.HTTP_201_CREATED)
         return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)
     


class ActivateUserApiView(APIView):
    def get(self, request, uidb64, token):
        try:
            
            uid = urlsafe_base64_decode(uidb64).decode()
            user = CustomUserModel._default_manager.get(pk=uid)
        except (TypeError, ValueError, OverflowError, CustomUserModel.DoesNotExist):
            return redirect(f'{settings.FRONTEND_URL}/info/activation-falied')

        if user is not None and default_token_generator.check_token(user, token):
            user.is_active = True
            user.save()
            return redirect(f'{settings.FRONTEND_URL}/info/activation-success')

        else:
          return redirect(f'{settings.FRONTEND_URL}/info/activation-falied')


class CookieTokenLoginApiView(APIView):
     def post(self,request):
          email = request.data.get('email')
          password = request.data.get('password')

          if not email or not password:
               return Response({'error':'Email and password are required.'},status=status.HTTP_400_BAD_REQUEST)
          
          user = authenticate(request,email=email,password=password)
          if user is  None:
               return Response({'error':'Invalid credentials!'},status=status.HTTP_400_BAD_REQUEST)
          
          refresh = RefreshToken.for_user(user=user)
          refresh_expiry = timezone.now() + settings.SIMPLE_JWT['REFRESH_TOKEN_LIFETIME']
          response = Response(
              {
                    'message':'Login successfull!',
                    'user':{
                          'email':user.email,
                          'full_name':user.get_full_name()

                     },
                     'access_token':str(refresh.access_token)
                     
               },
          )
          

          response.set_cookie(
               key=settings.SIMPLE_JWT['AUTH_COOKIE_REFRESH'],
               value=str(refresh),
               expires=refresh_expiry,
               secure=settings.SIMPLE_JWT['AUTH_COOKIE_SECURE'],
               httponly=settings.SIMPLE_JWT['AUTH_COOKIE_HTTP_ONLY'],
               samesite=settings.SIMPLE_JWT['AUTH_COOKIE_SAMESITE'],
               path=settings.SIMPLE_JWT['AUTH_COOKIE_PATH']
               )
          csrf_token = csrf.get_token(request)
     

          response['X-CSRFToken'] = csrf_token
          
          return response

class CookieTokenRefreshView(APIView):
     permission_classes = [AllowAny]
     def post(self,request):
          enforce_csrf(request)
          refresh_token = request.COOKIES.get(settings.SIMPLE_JWT['AUTH_COOKIE_REFRESH'])
          if refresh_token is None:
               return Response('Refresh token must be provided',status=status.HTTP_400_BAD_REQUEST)
          

          try:
               refresh = RefreshToken(refresh_token)
               refresh_expiry = timezone.now() + settings.SIMPLE_JWT['REFRESH_TOKEN_LIFETIME']
               response = Response({
                    
                         'access_token':str(refresh.access_token),

                    
               },status=status.HTTP_200_OK)
               response.set_cookie(
                    key=settings.SIMPLE_JWT['AUTH_COOKIE_REFRESH'],
                    value=str(refresh),
                    expires=refresh_expiry,
                    secure=settings.SIMPLE_JWT['AUTH_COOKIE_SECURE'],
                    httponly=settings.SIMPLE_JWT['AUTH_COOKIE_HTTP_ONLY'],
                    samesite=settings.SIMPLE_JWT['AUTH_COOKIE_SAMESITE'],
                    path=settings.SIMPLE_JWT['AUTH_COOKIE_PATH']
               
               )
               csrf_token = csrf.get_token(request)
               response['X-CSRFToken'] = csrf_token
               return response

          except TokenError:
               return Response({'message':'Invalid or expired tokens'},status=status.HTTP_400_BAD_REQUEST)
          
          


class LogoutApiView(APIView):

     def post(self,request):
          refresh_token = request.COOKIES.get(settings.SIMPLE_JWT['AUTH_COOKIE_REFRESH'])
          
          if refresh_token is not  None:
               try:
                   token = RefreshToken(refresh_token)
                   token.blacklist()
               except TokenError:
                    pass 
          response = Response({"message":"Logged out"},status=status.HTTP_200_OK)
          response.delete_cookie(settings.SIMPLE_JWT['AUTH_COOKIE_REFRESH'],path='/')
          response.delete_cookie("csrftoken",path='/')
          
          return response


class ForgotPasswordApiView(APIView):
     def post(self,request):
          
          email = request.data.get('email')
          if not email:
               return Response({'error':'Email must be provided'},status=status.HTTP_400_BAD_REQUEST)
          try:
               user = CustomUserModel.objects.get(email=email)
          except CustomUserModel.DoesNotExist:
               return Response({'error': 'User with this email does not exist'}, status=status.HTTP_400_BAD_REQUEST)


          subject = 'Reset your password'
          template = 'user_accounts/forgot_password_email.html'
          send_link(request,user,subject,template)
          return Response({'message':'please check your email to reset your password'},status=status.HTTP_200_OK)

class ConfirmForgotPasswordApiView(APIView):
     def post(self,request,uidb64,token):
          password = request.data.get('password')
          confirm_password = request.data.get('confirm_password')
          
          if password is not None and confirm_password is not None :
               if password != confirm_password:
                  return Response({'error':'Password must match'},status=status.HTTP_400_BAD_REQUEST)
          else:
               return Response({'error':'Please provide both password and confirm password'},status=status.HTTP_400_BAD_REQUEST)

          try:
               uid = urlsafe_base64_decode(uidb64).decode()
               user = CustomUserModel._default_manager.get(pk=uid)
          except (TypeError, ValueError, OverflowError, CustomUserModel.DoesNotExist):
            user = None

          if user is not None and  default_token_generator.check_token(user,token):
             try:
                validate_password(password, user)
             except ValidationError as e:
                return Response({'error': list(e.messages)}, status=status.HTTP_400_BAD_REQUEST)
             user.set_password(password)
             user.save()
             return Response({'message': 'Password reset successful'}, status=status.HTTP_200_OK)

          else:
            return Response(
                {"error": "Invalid or expired activation link."},
                status=status.HTTP_400_BAD_REQUEST,
            )
        




class ProtectedView(APIView):
     authentication_classes = [CustomAuthentication]
     permission_classes = [IsAuthenticated]
     
     def get(self,request):
         return Response({
              'name':request.user.get_full_name(),
              'email':request.user.email,
              'role':request.user.user_role  

         },status=status.HTTP_200_OK)