class Profile {
    constructor() {
        this.baseUrl = '/api/students';
        this.loadProfile();
    }

    async loadProfile() {
        if (!auth.isAuthenticated()) {
            window.location.href = '/login/';
            return;
        }

        try {
            const response = await fetch(`${this.baseUrl}/profile/`, {
                headers: auth.getHeaders()
            });

            if (!response.ok) {
                if (response.status === 401) {
                    auth.logout();
                    return;
                }
                throw new Error('Failed to load profile');
            }

            const profileData = await response.json();
            this.renderProfile(profileData);
        } catch (error) {
            console.error('Error loading profile:', error);
            auth.showAlert('error', 'Failed to load profile data');
        }
    }

    renderProfile(profileData) {
        const mainContent = document.getElementById('mainContent');
        if (!mainContent) return;

        mainContent.innerHTML = `
            <div class="container py-4">
                <div class="row">
                    <div class="col-md-8 mx-auto">
                        <div class="card">
                            <div class="card-body">
                                <h2 class="card-title mb-4">Student Profile</h2>
                                <div class="row mb-3">
                                    <div class="col-md-4 fw-bold">Student Number:</div>
                                    <div class="col-md-8">${profileData.student_number || 'Not yet provided'}</div>
                                </div>
                                <div class="row mb-3">
                                    <div class="col-md-4 fw-bold">Name:</div>
                                    <div class="col-md-8">
                                        ${profileData.last_name}, ${profileData.first_name} ${profileData.middle_initial || ''}
                                    </div>
                                </div>
                                <div class="row mb-3">
                                    <div class="col-md-4 fw-bold">Email:</div>
                                    <div class="col-md-8">${profileData.email}</div>
                                </div>
                                <div class="row mb-3">
                                    <div class="col-md-4 fw-bold">Course:</div>
                                    <div class="col-md-8">${profileData.course}</div>
                                </div>
                                <div class="row mb-3">
                                    <div class="col-md-4 fw-bold">Year Level:</div>
                                    <div class="col-md-8">${profileData.year} Year</div>
                                </div>
                                <div class="row mb-3">
                                    <div class="col-md-4 fw-bold">Status:</div>
                                    <div class="col-md-8">
                                        <span class="badge ${profileData.graduating ? 'bg-success' : 'bg-primary'}">
                                            ${profileData.graduating ? 'Graduating' : 'Regular'}
                                        </span>
                                    </div>
                                </div>
                                <div class="row mb-3">
                                    <div class="col-md-4 fw-bold">Gender:</div>
                                    <div class="col-md-8">${profileData.gender}</div>
                                </div>
                                <div class="row mb-3">
                                    <div class="col-md-4 fw-bold">Birth Date:</div>
                                    <div class="col-md-8">${profileData.birthdate}</div>
                                </div>
                                <div class="row mb-3">
                                    <div class="col-md-4 fw-bold">Contact Number:</div>
                                    <div class="col-md-8">${profileData.contact_number || 'Not provided'}</div>
                                </div>
                                <div class="row mb-3">
                                    <div class="col-md-4 fw-bold">Address:</div>
                                    <div class="col-md-8">
                                        ${profileData.address || 'Not provided'}<br>
                                        ${profileData.city || ''} ${profileData.province ? ', ' + profileData.province : ''}
                                    </div>
                                </div>
                                <div class="row mb-3">
                                    <div class="col-md-4 fw-bold">Date Registered:</div>
                                    <div class="col-md-8">${new Date(profileData.date_registered).toLocaleDateString()}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
}

// Initialize profile when the page loads
document.addEventListener('DOMContentLoaded', () => {
    const profile = new Profile();
});
