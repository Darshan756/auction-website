from django.contrib import admin
from .models import Auctions
# Register your models here.
class CustomAuctionAdmin(admin.ModelAdmin):
    list_display = ['buyer','category','title','status','deadline']
    list_filter = ['status','category','deadline']
    list_display_links = ['buyer','title']
    ordering = ['-created_at']
admin.site.register(Auctions,CustomAuctionAdmin)