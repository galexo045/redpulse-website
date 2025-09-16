document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const matchForm = document.getElementById('matchForm');
    const volunteerProfile = document.getElementById('volunteerProfile');

    // Handle user login
    if (loginForm) {
        loginForm.addEventListener('submit', function(event) {
            event.preventDefault();
            const formData = new FormData(loginForm);
            fetch('/api/login', {
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    window.location.href = '/dashboard.html';
                } else {
                    alert(data.message);
                }
            });
        });
    }

    // Handle user registration
    if (registerForm) {
        registerForm.addEventListener('submit', function(event) {
            event.preventDefault();
            const formData = new FormData(registerForm);
            fetch('/api/register', {
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    alert('Registration successful! Please log in.');
                    window.location.href = '/login.html';
                } else {
                    alert(data.message);
                }
            });
        });
    }

    // Handle matching requestor with volunteer
    if (matchForm) {
        matchForm.addEventListener('submit', function(event) {
            event.preventDefault();
            const formData = new FormData(matchForm);
            fetch('/api/match', {
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    alert('Matching suggestions sent to volunteers in your area.');
                } else {
                    alert(data.message);
                }
            });
        });
    }

    // Load volunteer profile
    if (volunteerProfile) {
        fetch('/api/profile')
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                document.getElementById('donationCount').innerText = data.donations;
                document.getElementById('rewardLevel').innerText = data.rewardLevel;
            } else {
                alert(data.message);
            }
        });
    }
});