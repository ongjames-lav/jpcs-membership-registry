from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import Student

@admin.register(Student)
class StudentAdmin(UserAdmin):
    list_display = ('email', 'last_name', 'first_name', 'middle_initial', 'course', 'year', 'gender', 'graduating')
    list_filter = ('graduating', 'year', 'course', 'gender')
    search_fields = ('email', 'last_name', 'first_name', 'course')
    ordering = ('last_name', 'first_name')
    
    fieldsets = (
        (None, {'fields': ('email', 'password')}),
        ('Personal info', {
            'fields': ('last_name', 'first_name', 'middle_initial', 'course', 'year', 'gender', 'graduating')
        }),
        ('Permissions', {
            'fields': ('is_active', 'is_staff', 'is_superuser', 'groups', 'user_permissions'),
        }),
        ('Important dates', {'fields': ('last_login', 'date_joined')}),
    )
    
    add_fieldsets = (
        (None, {
            'classes': ('wide',),
            'fields': ('email', 'password1', 'password2', 'last_name', 'first_name', 'middle_initial', 
                      'course', 'year', 'gender', 'graduating'),
        }),
    )
