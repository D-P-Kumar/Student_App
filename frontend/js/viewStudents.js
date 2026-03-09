document.addEventListener('DOMContentLoaded', () => {
    const studentDataEl = document.getElementById('studentData');
    const searchInput = document.getElementById('searchInput');
    const noDataMessage = document.getElementById('noDataMessage');

    if (!studentDataEl) return;

    let students = JSON.parse(localStorage.getItem('students')) || [];

    // Initial render
    renderTable(students);

    // Search functionality
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            const filtered = students.filter(student => 
                student.name.toLowerCase().includes(term) ||
                student.email.toLowerCase().includes(term) ||
                student.course.toLowerCase().includes(term)
            );
            renderTable(filtered);
        });
    }

    function renderTable(data) {
        studentDataEl.innerHTML = '';
        
        if (data.length === 0) {
            if (noDataMessage) noDataMessage.style.display = 'block';
        } else {
            if (noDataMessage) noDataMessage.style.display = 'none';
            data.forEach(student => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${student.id}</td>
                    <td>${student.name}</td>
                    <td>${student.email}</td>
                    <td>${student.phone}</td>
                    <td><span style="background: #e0e7ff; color: #4338ca; padding: 4px 8px; border-radius: 12px; font-size: 0.85rem;">${student.course}</span></td>
                `;
                studentDataEl.appendChild(tr);
            });
        }
    }
});
