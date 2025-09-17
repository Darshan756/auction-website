from django.db import models

class Categories(models.TextChoices):
    
    SERVICES     = ('services', 'Services')
    ELECTRONICS  = ('electronics', 'Electronics')

class Status(models.TextChoices):
     
       ACTIVE    =  ('active','Active')
       CLOSED    =  ('closed','Closed')
       CANCELLED =  ('cancelled','Cancelled')
    