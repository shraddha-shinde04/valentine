from django.urls import path
from . import views

urlpatterns = [
    path('', views.home, name='home'),
    path('save/', views.save_response, name='save'),
]

urlpatterns = [
    path('', views.home, name='home'),
    path('save/', views.save_response, name='save'),
    path('enter/', views.enter, name='enter'),  # ← add this
]