from django.contrib import admin
from .models import CustomUserModel
# Register your models here.
class CustomUserAdmin(admin.ModelAdmin):
    list_display = ['first_name','last_name','email','phone_number','user_role','organization_type']
    list_filter = ['user_role','organization_type']

admin.site.register(CustomUserModel,CustomUserAdmin)



    