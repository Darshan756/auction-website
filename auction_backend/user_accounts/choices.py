from django.db import models

class OrganizationTypes(models.TextChoices):
    RETAILER    = 'Retailer','Retailer / Small Shop'
    WHOLESALER  = 'Wholesaler','Wholesaler / Trader'
    DISTRIBUTOR =  'Distributor','Distributor / Supplier'

    SINGLE_PERSON_SELLER = 'SinglePersonSeller','Single-Person Enterprise / Seller'
    SMALL_B2B_SELLER = 'SmallB2BSeller' , 'Small B2B Business / Seller'
    WHOLESALER_SELLER = 'WholesalerSeller','WholeSaler / Seller' 
    DISTRIBUTOR_SELLER = 'DistributorSeller','Distributor / Seller'


class UserTypes(models.TextChoices):
    BUYER = 'Buyer','Buyer'
    SELLER = 'Seller','Seller'