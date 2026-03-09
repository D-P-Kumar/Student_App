document.addEventListener('DOMContentLoaded', () => {
    const manageDataEl = document.getElementById('manageData');
    const editModal = document.getElementById('editModal');
    const closeBtn = document.querySelector('.close-btn');
    const updateForm = document.getElementById('updateForm');

    if (!manageDataEl) return;

    let students = JSON.parse(localStorage.getItem('students')) || [];

    function renderManageTable() {
        manageDataEl.innerHTML = '';
        if (students.length === 0) {
            manageDataEl.innerHTML = '<tr><td colspan="5" style="text-align:center;">No students available to manage.</td></tr>';
            return;
        }

        students.forEach(student => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.email}</td>
                <td>${student.course}</td>
                <td>
                    <button class="btn btn-primary btn-sm" onclick="openEditModal(${student.id})">Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteStudent(${student.id})">Delete</button>
                </td>
            `;
            manageDataEl.appendChild(tr);
        });
    }

    // Modal UI handling
    if (closeBtn) {
        closeBtn.onclick = () => editModal.style.display = 'none';
    }
    
    window.onclick = (e) => {
        if (e.target === editModal) editModal.style.display = 'none';
    }

    // Assigning to window so inline onclick works
    window.openEditModal = (id) => {
        const student = students.find(s => s.id === id);
        if (student) {
            document.getElementById('edit-id').value = student.id;
            document.getElementById('edit-name').value = student.name;
            document.getElementById('edit-email').value = student.email;
            document.getElementById('edit-phone').value = student.phone;
            document.getElementById('edit-course').value = student.course;
            editModal.style.display = 'flex';
        }
    };

    window.deleteStudent = (id) => {
        if (confirm('Are you sure you want to delete this student record?')) {
            students = students.filter(s => s.id !== id);
            localStorage.setItem('students', JSON.stringify(students));
            renderManageTable();
        }
    };

    if (updateForm) {
        updateForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const id = parseInt(document.getElementById('edit-id').value);
            const name = document.getElementById('edit-name').value;
            const email = document.getElementById('edit-email').value;
            const phone = document.getElementById('edit-phone').value;
            const course = document.getElementById('edit-course').value;

            const index = students.findIndex(s => s.id === id);
            if (index !== -1) {
                students[index] = { id, name, email, phone, course };
                localStorage.setItem('students', JSON.stringify(students));
                editModal.style.display = 'none';
                renderManageTable();
                alert('Student updated successfully!');
            }
        });
    }

    // Initial render
    renderManageTable();
});
