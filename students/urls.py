from django.urls import path, include
from rest_framework.routers import DefaultRouter
from django.views.generic import TemplateView
from .views import StudentViewSet, get_admin_students, admin_panel

# API router setup
router = DefaultRouter()
router.register(r'students', StudentViewSet)

urlpatterns = [
    # Frontend URLs
    path('', TemplateView.as_view(template_name='register.html'), name='register'),
    path('admin-panel/', admin_panel, name='admin-panel'),
    
    # API URLs
    path('api/admin-students/', get_admin_students, name='admin-students'),
    path('api/', include(router.urls)),
]
