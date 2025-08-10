class Registration {
    constructor() {
        this.baseUrl = '/api';
        this.setupRegistrationForm();
    }

    setupRegistrationForm() {
        const mainContent = document.getElementById('mainContent');
        if (!mainContent) return;

        mainContent.innerHTML = `
            <div class="row justify-content-center">
                <div class="col-md-8">
                    <div class="card">
                        <div class="card-body">
                            <h3 class="card-title text-center">Student Registration</h3>
                            <form id="registrationForm">
                                <div class="row">
                                    <div class="col-md-4 mb-3">
                                        <label class="form-label">First Name</label>
                                        <input type="text" class="form-control" name="first_name" required>
                                    </div>
                                    <div class="col-md-4 mb-3">
                                        <label class="form-label">Last Name</label>
                                        <input type="text" class="form-control" name="last_name" required>
                                    </div>
                                    <div class="col-md-4 mb-3">
                                        <label class="form-label">Middle Initial</label>
                                        <input type="text" class="form-control" name="middle_initial" maxlength="1">
                                    </div>
                                </div>
                                <div class="row">
                                    <div class="col-md-6 mb-3">
                                        <label class="form-label">Email</label>
                                        <input type="email" class="form-control" name="email" required>
                                    </div>
                                    <div class="col-md-6 mb-3">
                                        <label class="form-label">Password</label>
                                        <input type="password" class="form-control" name="password" required>
                                    </div>
                                </div>
                                <div class="row">
                                    <div class="col-md-4 mb-3">
                                        <label class="form-label">Year Level</label>
                                        <select class="form-select" name="year" required>
                                            <option value="1">1st Year</option>
                                            <option value="2">2nd Year</option>
                                            <option value="3">3rd Year</option>
                                            <option value="4">4th Year</option>
                                        </select>
                                    </div>
                                    <div class="col-md-4 mb-3">
                                        <label class="form-label">Gender</label>
                                        <select class="form-select" name="gender" required>
                                            <option value="Male">Male</option>
                                            <option value="Female">Female</option>
                                        </select>
                                    </div>
                                    <div class="col-md-4 mb-3">
                                        <label class="form-label">Birth Date</label>
                                        <input type="date" class="form-control" name="birthdate" required>
                                    </div>
                                </div>
                                <div class="row">
                                    <div class="col-12 mb-3">
                                        <label class="form-label">Address</label>
                                        <textarea class="form-control" name="address" rows="2"></textarea>
                                    </div>
                                </div>
                                <div class="row">
                                    <div class="col-md-6 mb-3">
                                        <label class="form-label">City</label>
                                        <input type="text" class="form-control" name="city">
                                    </div>
                                    <div class="col-md-6 mb-3">
                                        <label class="form-label">Province</label>
                                        <input type="text" class="form-control" name="province">
                                    </div>
                                </div>
                                <div class="d-flex justify-content-between">
                                    <button type="button" class="btn btn-secondary" onclick="window.location.href='/login/'">
                                        Back to Login
                                    </button>
                                    <button type="submit" class="btn btn-primary">
                                        Register
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        `;

        document.getElementById('registrationForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.register();
        });
    }

    async register() {
        const form = document.getElementById('registrationForm');
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        try {
            const response = await fetch(`${this.baseUrl}/students/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(
                    Object.entries(errorData)
                        .map(([key, value]) => `${key}: ${value}`)
                        .join('\n')
                );
            }

            const result = await response.json();
            // Store tokens
            localStorage.setItem('token', result.token);
            localStorage.setItem('refreshToken', result.refresh);
            
            // Show success message and redirect
            auth.showAlert('success', 'Registration successful! Redirecting to dashboard...');
            setTimeout(() => {
                window.location.href = '/dashboard/';
            }, 1500);
        } catch (error) {
            auth.showAlert('error', 'Registration failed: ' + error.message);
        }
    }
}

// Initialize registration when the page loads
document.addEventListener('DOMContentLoaded', () => {
    if (window.location.pathname === '/register/') {
        const registration = new Registration();
    }
});
