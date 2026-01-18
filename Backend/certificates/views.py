def is_admin(user):
    return user.groups.filter(name='admin').exists()

import pandas as pd
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.http import HttpResponse
from reportlab.pdfgen import canvas
from .models import Certificate
from .serializers import CertificateSerializer
from rest_framework.permissions import IsAuthenticated
from rest_framework.decorators import permission_classes



@api_view(['GET'])
def health(request):
    return Response({"status": "ok"})


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def upload_excel(request):
    file = request.FILES.get("file")
    if not file:
        return Response({"error": "File required"}, status=400)

    df = pd.read_excel(file)
    count = 0

    for _, row in df.iterrows():
        Certificate.objects.update_or_create(
            certificate_id=row["certificate_id"],
            defaults={
                "student_name": row["student_name"],
                "internship_domain": row["internship_domain"],
                "start_date": row["start_date"],
                "end_date": row["end_date"],
            }
        )
        count += 1

    return Response({"uploaded": count})


@api_view(['GET'])
def verify_certificate(request, certificate_id):
    try:
        cert = Certificate.objects.get(certificate_id=certificate_id)
        return Response(CertificateSerializer(cert).data)
    except Certificate.DoesNotExist:
        return Response({"error": "Invalid certificate"}, status=404)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def download_certificate(request, certificate_id):
    try:
        cert = Certificate.objects.get(certificate_id=certificate_id)
    except Certificate.DoesNotExist:
        return Response({"error": "Not found"}, status=404)

    response = HttpResponse(content_type="application/pdf")
    response["Content-Disposition"] = f'attachment; filename="{certificate_id}.pdf"'

    p = canvas.Canvas(response)
    p.drawString(100, 750, "CERTIFICATE OF COMPLETION")
    p.drawString(100, 700, f"Name: {cert.student_name}")
    p.drawString(100, 670, f"Domain: {cert.internship_domain}")
    p.drawString(100, 640, f"From {cert.start_date} to {cert.end_date}")
    p.drawString(100, 610, f"Certificate ID: {cert.certificate_id}")
    p.showPage()
    p.save()

    return response


# Create your views here.
