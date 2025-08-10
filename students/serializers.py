from rest_framework import serializers
from django.utils import timezone
from .models import Student

class StudentSerializer(serializers.ModelSerializer):
    # Define read-only fields
    date_registered = serializers.DateTimeField(read_only=True)
    last_updated = serializers.DateTimeField(read_only=True)
    course = serializers.CharField(read_only=True)
    graduating = serializers.BooleanField(read_only=True)

    class Meta:
        model = Student
        fields = [
            'id', 'email', 'student_number',
            'last_name', 'first_name', 'middle_initial',
            'course', 'year', 'section', 'graduating',
            'gender', 'birthdate', 'contact_number',
            'address', 'city', 'province',
            'date_registered', 'last_updated'
        ]
    
    def validate_student_number(self, value):
        # If no student number is provided, that's okay
        if not value:
            return value
            
        # If a student number is provided, it must be exactly 9 digits
        import re
        if not re.match(r'^\d{9}$', value):
            raise serializers.ValidationError(
                "Student number must be exactly 9 digits"
            )
        return value
