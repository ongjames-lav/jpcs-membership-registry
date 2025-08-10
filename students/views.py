from rest_framework import viewsets, status
from rest_framework.response import Response
from rest_framework.decorators import api_view
from rest_framework.permissions import AllowAny
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.shortcuts import render
from django.core.serializers import serialize
from .models import Student
from .serializers import StudentSerializer
import json

class StudentViewSet(viewsets.ModelViewSet):
    permission_classes = [AllowAny]
    queryset = Student.objects.all()
    serializer_class = StudentSerializer

    def create(self, request):
        serializer = self.get_serializer(data=request.data)
        if serializer.is_valid():
            try:
                student = serializer.save()
                return Response({
                    'message': 'Student registered successfully',
                    'student': self.get_serializer(student).data
                }, status=status.HTTP_201_CREATED)
                
            except Exception as e:
                return Response({
                    'error': str(e),
                    'code': 'registration_failed'
                }, status=status.HTTP_400_BAD_REQUEST)
                
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def update(self, request, *args, **kwargs):
        # Remove student_number from request data if present
        if 'student_number' in request.data:
            # Create a mutable copy of the data
            mutable_data = request.data.copy()
            # Remove student_number from the data
            del mutable_data['student_number']
            request._full_data = mutable_data
        
        partial = kwargs.pop('partial', False)
        instance = self.get_object()
        serializer = self.get_serializer(instance, data=request.data, partial=partial)
        if serializer.is_valid():
            self.perform_update(serializer)
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

def get_admin_students(request):
    """Get students data for admin panel"""
    if request.method != 'GET':
        return JsonResponse({'error': 'Method not allowed'}, status=405)
    
    try:
        students = Student.objects.all().order_by('-date_registered')
        student_list = []
        
        for student in students:
            student_data = {
                'id': student.pk,
                'student_number': student.student_number,
                'last_name': student.last_name,
                'first_name': student.first_name,
                'middle_initial': student.middle_initial,
                'email': student.email,
                'course': student.course,
                'year': student.year,
                'section': student.section,
                'gender': student.gender,
                'graduating': student.graduating,
                'contact_number': student.contact_number,
                'address': student.address,
                'city': student.city,
                'province': student.province,
                'date_registered': student.date_registered.strftime('%Y-%m-%d %H:%M:%S') if student.date_registered else None
            }
            student_list.append(student_data)
        
        return JsonResponse(student_list, safe=False)
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)

def admin_panel(request):
    """Render the admin panel template with initial data"""
    print("admin_panel view called")
    students = Student.objects.all().order_by('-date_registered')
    print(f"Found {students.count()} students for initial data")
    
    # Convert students to list for template
    student_list = []
    for student in students:
        student_list.append({
            'id': student.pk,
            'student_number': student.student_number,
            'last_name': student.last_name,
            'first_name': student.first_name,
            'middle_initial': student.middle_initial or '',
            'email': student.email,
            'course': student.course,
            'year': student.year,
            'section': student.section or '',
            'gender': student.gender,
            'graduating': student.graduating,
            'contact_number': student.contact_number or '',
            'address': student.address or '',
            'city': student.city or '',
            'province': student.province or '',
            'date_registered': student.date_registered.strftime('%Y-%m-%d %H:%M:%S') if student.date_registered else ''
        })
    
    context = {
        'initial_students': json.dumps(student_list)
    }
    print(f"Rendering template with {len(student_list)} students")
    return render(request, 'admin_panel.html', context)
