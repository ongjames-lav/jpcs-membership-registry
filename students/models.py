from django.db import models
from django.utils import timezone

class Student(models.Model):
    # Personal Information
    email = models.EmailField('Email Address', unique=True)
    student_number = models.CharField('Student Number', max_length=9, unique=True, blank=True, null=True, help_text="Enter your 9-digit student number")
    last_name = models.CharField('Last Name', max_length=150)
    first_name = models.CharField('First Name', max_length=150)
    middle_initial = models.CharField('Middle Initial', max_length=1, blank=True, null=True)
    
    # Academic Information
    course = models.CharField('Course', max_length=100, default='BSIT', editable=False)
    year = models.IntegerField(
        'Year Level',
        choices=[(1, '1st Year'), (2, '2nd Year'), (3, '3rd Year'), (4, '4th Year')],
        default=1
    )
    section = models.CharField('Section', max_length=2, blank=True, null=True)
    graduating = models.BooleanField('Graduating', default=False, editable=False)
    
    # Personal Details
    gender = models.CharField(
        'Gender', 
        max_length=10, 
        choices=[('Male', 'Male'), ('Female', 'Female')]
    )
    birthdate = models.DateField(
        'Birth Date',
        null=True,
        blank=True
    )
    contact_number = models.CharField('Contact Number', max_length=15, blank=True, null=True)
    
    # Address Information
    address = models.TextField('Complete Address', blank=True, null=True)
    city = models.CharField('City', max_length=100, blank=True, null=True)
    province = models.CharField('Province', max_length=100, blank=True, null=True)
    
    # Additional Information
    date_registered = models.DateTimeField(
        'Date Registered',
        default=timezone.now,
        editable=False
    )
    last_updated = models.DateTimeField(
        'Last Updated',
        default=timezone.now,
        editable=False
    )

    def save(self, *args, **kwargs):
        # Set graduating status automatically based on year level
        self.graduating = (self.year == 4)
        # Ensure course is always BSIT
        self.course = 'BSIT'
        # Update timestamps
        if not self.pk:  # Only set date_registered for new instances
            self.date_registered = timezone.now()
        self.last_updated = timezone.now()
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.student_number} - {self.last_name}, {self.first_name}"

    class Meta:
        ordering = ['last_name', 'first_name']
