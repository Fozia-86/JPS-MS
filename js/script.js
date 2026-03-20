
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const loginSection = document.getElementById('login-section');
    const dashboardSection = document.getElementById('dashboard-section');
    const featureButtons = document.querySelectorAll('.feature-button');
    const featureContent = document.getElementById('feature-content');

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = e.target.username.value;
            const password = e.target.password.value;

            // Hardcoded credentials for demonstration
            if (username === 'admin' && password === 'password') {
                loginSection.style.display = 'none';
                dashboardSection.style.display = 'block';
            } else {
                alert('Invalid credentials');
            }
        });
    }

    featureButtons.forEach(button => {
        button.addEventListener('click', () => {
            const feature = button.dataset.feature;
            featureContent.innerHTML = `<h3>${feature.charAt(0).toUpperCase() + feature.slice(1)}</h3><p>This is the content for ${feature}.</p>`;
        });
    });
});
