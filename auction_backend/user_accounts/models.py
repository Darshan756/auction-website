from django.db import models
from django.contrib.auth.models import User , BaseUserManager , AbstractBaseUser , PermissionsMixin
import uuid
from .choices import UserTypes,OrganizationTypes
from django.core.validators import MinLengthValidator, RegexValidator
# Create your models here.
def identity_proof_location(instance,filename):
    return f'identity_proofs/{instance.first_name}/{filename}'
def address_proof_location(instance,filename):
    return f'address_proofs/{instance.first_name}/{filename}'

class CustomManager(BaseUserManager):
    def create_user(self,email,password=None,**extra_kwargs):
        if not email:
            return ValueError(_("Email is required"))
        email = self.normalize_email(email)
        user = self.model(email=email,**extra_kwargs)
        user.set_password(password)
        user.save(using = self._db)
        return user 
    
    def create_superuser(self,email,password=None,**extra_kwargs):
        extra_kwargs.setdefault("is_active" , True)
        extra_kwargs.setdefault("is_staff", True)
        extra_kwargs.setdefault("is_superuser", True)
        
        if extra_kwargs.get("is_active") is not True:
            raise ValueError("Superuser must be active user.")
        if extra_kwargs.get("is_staff") is not  True:
            raise ValueError("Superuser must have is_staff True.")
        if extra_kwargs.get('is_superuser') is not True:
            raise ValueError("Superuser must have is_superuser True.")
        
        return self.create_user(email=email,password=password,**extra_kwargs)
    
class CustomUserModel(AbstractBaseUser,PermissionsMixin):
    id              = models.UUIDField(primary_key=True,unique=True,default=uuid.uuid4)
    first_name      = models.CharField(max_length=50)
    last_name       = models.CharField(max_length=50)
    email           = models.EmailField(max_length=100,unique=True)
    phone_number    = models.CharField(max_length=15)
    user_role       = models.CharField(max_length=50,choices=UserTypes.choices,db_index=True)
    organization_type = models.CharField(max_length=50,choices=OrganizationTypes.choices,db_index=True)
    gst_number      = models.CharField(max_length=15,null=True,blank=True, validators=[
            MinLengthValidator(15),
            RegexValidator(
                regex=r'^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$',
                message="Invalid GST number format"
            )
        ])
    address_line_1  = models.CharField(max_length=150)
    address_line_2  = models.CharField(max_length=150)
    address_proof   = models.FileField(upload_to=address_proof_location,blank=True,null=True)
    identity_proof  = models.FileField(upload_to=identity_proof_location,blank=True,null=True)
    city            = models.CharField(max_length=50)
    state           = models.CharField(max_length=50)
    country         = models.CharField(max_length=50)
    
    date_joined     = models.DateTimeField(auto_now_add=True)
    last_login      = models.DateTimeField(auto_now=True)
    is_active       = models.BooleanField(default=False)
    is_staff        = models.BooleanField(default=False)
    is_superuser    = models.BooleanField(default=False)
    
    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['first_name','last_name','phone_number']
    class Meta:
        verbose_name = 'User'
        verbose_name_plural = 'Users'
    objects = CustomManager()

    def get_full_name(self) -> str:
        return f'{self.first_name} {self.last_name}'
    
    def get_full_address(self) -> str:
        return f'{self.address_line_1} {self.address_line_2}'
    
    def __str__(self):
        return f' {self.email} {self.user_role} {self.organization_type}'
    

    



