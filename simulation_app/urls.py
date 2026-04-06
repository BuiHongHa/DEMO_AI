from django.urls import path
from . import views

urlpatterns = [
    path('', views.index, name='index'),
    path('api/run-simulation/', views.run_simulation_api, name='run_simulation_api'),
]