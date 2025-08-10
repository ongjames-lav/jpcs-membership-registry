class StudentManager {
    constructor() {
        this.baseUrl = '/api';
    }

    async registerStudent(formData) {
        try {
            const response = await fetch(`${this.baseUrl}/students/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            const result = await response.json();

            if (!response.ok) {
                const errorMessage = result.detail || Object.values(result).join(', ');
                throw new Error(errorMessage);
            }

            return {
                success: true,
                student_number: result.student_number,
                message: result.message || 'Registration successful!'
            };
        } catch (error) {
            return {
                success: false,
                message: error.message
            };
        }
    }
}

const studentManager = new StudentManager();
