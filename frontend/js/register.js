document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.getElementById('registerForm');
    const messageEl = document.getElementById('message');

    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Get values
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const course = document.getElementById('course').value;

            // Basic validation
            if (!name || !email || !phone || !course) {
                showMessage('Please fill in all fields.', 'error-msg');
                return;
            }

            // Mock saving to database using localStorage for frontend demonstration
            let students = JSON.parse(localStorage.getItem('students')) || [];
            
            // Generate unique ID
            const id = students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1;

            const newStudent = { id, name, email, phone, course };
            students.push(newStudent);
            localStorage.setItem('students', JSON.stringify(students));

            showMessage('Student registered successfully!', 'success-msg');
            registerForm.reset();
        });
    }

    function showMessage(text, className) {
        if (!messageEl) return;
        messageEl.textContent = text;
        messageEl.className = `message ${className}`;
        setTimeout(() => {
            messageEl.textContent = '';
            messageEl.className = 'message';
        }, 3000);
    }
});
