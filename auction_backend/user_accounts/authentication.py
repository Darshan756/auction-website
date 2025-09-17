from rest_framework_simplejwt.authentication import JWTAuthentication
from django.conf import settings

from rest_framework import exceptions


    

class CustomAuthentication(JWTAuthentication):
      def authenticate(self,request):
            header = self.get_header(request)
            if header is None:
               return None
            else:
                token = self.get_raw_token(header)
            if token is None:
                 return None 
            validated_token = self.get_validated_token(token)
            return self.get_user(validated_token),validated_token

    