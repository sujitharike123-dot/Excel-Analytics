from django.urls import path
from .views import health, upload_excel, verify_certificate, download_certificate

urlpatterns = [
    path('health/', health),
    path('upload/', upload_excel),
    path('verify/<str:certificate_id>/', verify_certificate),
    path('download/<str:certificate_id>/', download_certificate),
]
