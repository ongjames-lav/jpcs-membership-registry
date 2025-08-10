class Router {
    constructor() {
        // Wait for auth to be available before initializing
        if (typeof auth !== 'undefined') {
            this.init();
        } else {
            // Wait for auth to be loaded
            window.addEventListener('authLoaded', () => this.init());
        }
    }

    init() {
        this.handleRoute();
        window.addEventListener('popstate', () => this.handleRoute());
    }

    handleRoute() {
        const path = window.location.pathname;
        
        // Check if auth is available
        if (typeof auth === 'undefined') {
            console.warn('Auth not yet initialized');
            return;
        }

        const isAuthenticated = auth.isAuthenticated();

        // Public routes
        if (path === '/login/' || path === '/register/' || path === '/') {
            if (isAuthenticated) {
                this.redirect('/dashboard/');
                return;
            }
            return;
        }

        // Protected routes
        if (!isAuthenticated) {
            this.redirect('/login/');
            return;
        }
    }

    redirect(path) {
        window.location.href = path;
    }
}

// Initialize router when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new Router();
});
