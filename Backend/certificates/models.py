
from django.db import models

class Certificate(models.Model):
    certificate_id = models.CharField(max_length=50, unique=True)
    student_name = models.CharField(max_length=100)
    internship_domain = models.CharField(max_length=100)
    start_date = models.DateField()
    end_date = models.DateField()

    def __str__(self):
        return self.certificate_id
