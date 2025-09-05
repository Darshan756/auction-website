from rest_framework import serializers 
from .models import CustomUserModel
from .choices import OrganizationTypes , UserTypes
class UserRegisterSerializer(serializers.ModelSerializer):
       confirm_password = serializers.CharField(write_only=True,style={'input_type':'password'})
       password = serializers.CharField(write_only=True,style={'input_type':'password'})
       class Meta:
              model = CustomUserModel
              fields = ['first_name','last_name','email','phone_number','user_role','organization_type','gst_number','address_line_1','address_line_2','address_proof','identity_proof','city','state','country','password','confirm_password']
              extra_kwargs = {
                     'password':{'write_only':True,'min_length':8}

              }
        
      
       
       def validate(self,attrs):
              password = attrs.get('password')
              confirm_password = attrs.get('confirm_password')
             

              if password != confirm_password:
                     raise serializers.ValidationError('passwords does not match!')
              return attrs
       def create(self,validated_data):
              validated_data.pop('confirm_password')
              password = validated_data.pop('password')
              user = CustomUserModel.objects.create(**validated_data)
              user.set_password(password)
              user.save()
              return user


       
       

       