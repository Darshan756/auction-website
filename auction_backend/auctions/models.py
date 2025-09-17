from django.db import models
from user_accounts.models import CustomUserModel
from .choices import Categories,Status
from django.core.exceptions import ValidationError
from django.utils import timezone
# Create your models here.
class Auctions(models.Model):
    
    buyer           = models.ForeignKey(CustomUserModel,on_delete=models.CASCADE)
    category        = models.CharField(max_length=20,choices=Categories.choices)
    title           = models.CharField(max_length=100)
    description     = models.TextField()
    quantity        = models.PositiveIntegerField(null=True,blank=True,default=1)
    max_price  = models.DecimalField(max_digits=10,decimal_places=2)
    deadline        = models.DateTimeField(db_index=True)
    status          = models.CharField(max_length=20,choices=Status.choices,default=Status.ACTIVE,db_index=True)
    created_at      = models.DateTimeField(auto_now_add=True)
    updated_at      = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-created_at']
        verbose_name = "Auction"
        verbose_name_plural = "Auctions"

    def clean(self):
        now = timezone.now()
        if self.max_price < 0:
            raise ValidationError("Starting price cannot be negative")
        if self.deadline <= now:
            raise ValidationError("Deadline must be in the future")
        if self.buyer.user_role != 'Buyer':
            raise ValidationError("Only buyers are allowed to create auction")

    def __str__(self):
        return  f'{self.buyer} {self.category} {self.title} {self.status} {self.deadline}'
    
   
