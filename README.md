# Student Registry System

A web-based student registry system built with Django and modern JavaScript. This system allows for efficient management of student records, including features for adding, editing, and exporting student data.

## Features

- User Authentication and Authorization
- Student Records Management
- Excel and Word Export Functionality
- Responsive Admin Panel
- REST API Backend
- Modern UI with Real-time Updates

## Tech Stack

- Backend: Django + Django REST Framework
- Frontend: Vanilla JavaScript with Modern ES6+ Features
- Database: SQLite (default)
- UI: HTML5, CSS3 with Tailwind CSS
- Export Features: XLSX.js and docx.js

## Getting Started

1. Clone the repository:
```bash
git clone https://github.com/your-username/student-registry-django.git
cd student-registry-django
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Run migrations:
```bash
python manage.py migrate
```

4. Create a superuser:
```bash
python manage.py createsuperuser
```

5. Run the development server:
```bash
python manage.py runserver
```

6. Visit http://localhost:8000 in your browser

## API Endpoints

- `/api/students/` - List all students (GET) or create new student (POST)
- `/api/students/<id>/` - Get, update or delete specific student
- `/admin-panel/` - Admin interface for managing students
- `/api/admin-students/` - Admin-specific student management endpoints

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Security Considerations

This is a development version. For production:
- Change DEBUG to False
- Set proper ALLOWED_HOSTS
- Use environment variables for sensitive data
- Configure a production-grade database
- Set up proper static files serving
