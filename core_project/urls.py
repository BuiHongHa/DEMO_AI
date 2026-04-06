from django.contrib import admin
from django.urls import path, include # Nhớ thêm include vào đây

urlpatterns = [
    path('admin/', admin.site.urls),
    # Chuyển hướng các request ở trang chủ ('') vào urls.py của simulation_app
    path('', include('simulation_app.urls')), 
]