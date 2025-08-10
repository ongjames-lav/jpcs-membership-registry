from django.contrib import admin
from django.http import HttpResponse
import csv
from datetime import datetime
from .models import Student

@admin.register(Student)
class StudentAdmin(admin.ModelAdmin):
    actions = ["export_as_excel"]
    
    def export_as_excel(self, request, queryset):
        response = HttpResponse(content_type='text/csv')
        response['Content-Disposition'] = f'attachment; filename="students_{datetime.now().strftime("%Y%m%d_%H%M%S")}.csv"'
        
        writer = csv.writer(response)
        # Write the header row
        writer.writerow([
            'Student Number', 'Last Name', 'First Name', 'Middle Initial',
            'Email', 'Contact Number', 'Gender', 'Birthdate',
            'Course', 'Year', 'Section', 'Graduating Status',
            'Address', 'City', 'Province',
            'Date Registered', 'Last Updated'
        ])
        
        # Write data rows
        for student in queryset:
            writer.writerow([
                student.student_number,
                student.last_name,
                student.first_name,
                student.middle_initial,
                student.email,
                student.contact_number,
                student.gender,
                student.birthdate.strftime('%Y-%m-%d') if student.birthdate else '',
                student.course,
                student.year,
                student.section,
                'Graduating' if student.graduating else 'Regular',
                student.address,
                student.city,
                student.province,
                student.date_registered.strftime('%Y-%m-%d %H:%M:%S'),
                student.last_updated.strftime('%Y-%m-%d %H:%M:%S'),
            ])
        
        return response
    export_as_excel.short_description = "Export selected students to Excel"
    list_display = ('student_number', 'last_name', 'first_name', 'email', 'year', 'section', 'graduating', 'date_registered')
    list_filter = ('year', 'graduating', 'gender', 'date_registered')
    search_fields = ('student_number', 'last_name', 'first_name', 'email')
    ordering = ('student_number', 'last_name', 'first_name')
    
    fieldsets = (
        ('Personal Information', {
            'fields': (
                'student_number', 'last_name', 'first_name', 'middle_initial',
                'gender', 'birthdate', 'email', 'contact_number'
            )
        }),
        ('Academic Information', {
            'fields': ('course', 'year', 'section', 'graduating')
        }),
        ('Address Information', {
            'fields': ('address', 'city', 'province'),
            'classes': ('collapse',)
        }),
        ('Important Dates', {
            'fields': ('date_registered', 'last_updated'),
            'classes': ('collapse',)
        }),
    )
    
    readonly_fields = ('student_number', 'course', 'graduating', 'date_registered', 'last_updated')
