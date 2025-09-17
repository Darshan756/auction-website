from django.db import models

class OrganizationTypes(models.TextChoices):
    INDIVIDUAL    = 'Individual','Individual / Freelancer'
    ENTERPRISE  = 'Enterprise','Enterprise / Company'
    Retailer =  'Retailer','Retailer / Small Shop'

   
class UserTypes(models.TextChoices):
    BUYER = 'Buyer','Buyer'
    SELLER = 'Seller','Seller'
    BOTH = 'Both' , 'Both'