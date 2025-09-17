from django.urls import path
from . import views
urlpatterns = [
    path('register',views.UserRegisterationView.as_view(),name='register'),
    path('login',views.CookieTokenLoginApiView.as_view(),name='login'),
    path('logout',views.LogoutApiView.as_view(),name='login'),
    path('forgot-password',views.ForgotPasswordApiView.as_view(),name='forgot_password'),
    path('confirm-forgot-password/<str:uidb64>/<str:token>',views.ConfirmForgotPasswordApiView.as_view(),name='confirm_forgot_password'),


    path('profile',views.ProtectedView.as_view(),name='protected'),
    path('refresh',views.CookieTokenRefreshView.as_view(),name='refresh'),
    path('activate/<str:uidb64>/<str:token>', views.ActivateUserApiView.as_view(), name='activate'),
    

]
