// Admin Panel JavaScript
let students = []; // Main students data array
let isLoading = false;  // Flag to prevent multiple simultaneous loads
let refreshInterval; // Auto-refresh interval handler

// DOM Element references
let studentsTableBody;
let studentModal;
let modalTitle;
let studentForm;
let closeModalBtn;
let refreshBtn;
let exportExcelBtn;
let exportWordBtn;

// Initialize DOM elements
function initializeElements() {
    studentsTableBody = document.getElementById('studentsTableBody');
    studentModal = document.getElementById('studentModal');
    modalTitle = document.getElementById('modalTitle');
    studentForm = document.getElementById('studentForm');
    closeModalBtn = document.getElementById('closeModal');
    refreshBtn = document.getElementById('refreshBtn');
    exportExcelBtn = document.getElementById('exportExcelBtn');
    exportWordBtn = document.getElementById('exportWordBtn');
}

// Fetch CSRF token
function getCookie(name) {
    let cookieValue = null;
    if (document.cookie && document.cookie !== '') {
        const cookies = document.cookie.split(';');
        for (let i = 0; i < cookies.length; i++) {
            const cookie = cookies[i].trim();
            if (cookie.substring(0, name.length + 1) === (name + '=')) {
                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                break;
            }
        }
    }
    return cookieValue;
}

const csrftoken = getCookie('csrftoken');

// Fetch students data
async function fetchStudents(showLoading = true) {
    if (isLoading) return;
    isLoading = true;

    if (showLoading) {
        if (refreshBtn) {
            const icon = refreshBtn.querySelector('.refresh-icon');
            if (icon) {
                icon.classList.add('spinning');
            }
            refreshBtn.disabled = true;
        }
        if (studentsTableBody) {
            studentsTableBody.innerHTML = `
                <tr>
                    <td colspan="9" class="text-center py-4">
                        <div class="flex items-center justify-center gap-2">
                            <svg class="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Loading students...
                        </div>
                    </td>
                </tr>
            `;
        }
    }

    try {
        const response = await fetch('/api/admin-students/', {
            headers: {
                'Accept': 'application/json',
                'X-CSRFToken': csrftoken
            },
            credentials: 'same-origin'
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        students = data;
        renderStudents();

    } catch (error) {
        console.error('Error fetching students:', error);
        studentsTableBody.innerHTML = `
            <tr>
                <td colspan="9" class="text-center py-4 text-red-500">
                    Failed to load students. ${error.message}
                </td>
            </tr>
        `;
    } finally {
        isLoading = false;
        if (showLoading && refreshBtn) {
            const icon = refreshBtn.querySelector('.refresh-icon');
            if (icon) {
                icon.classList.remove('spinning');
            }
            refreshBtn.disabled = false;
        }
    }
}

// Render students table
function renderStudents() {
    if (!students || students.length === 0) {
        studentsTableBody.innerHTML = `
            <tr>
                <td colspan="9" class="text-center py-4 text-gray-500">
                    No students found in the database
                </td>
            </tr>
        `;
        return;
    }

    studentsTableBody.innerHTML = '';
    students.forEach(student => {
        const row = document.createElement('tr');
        row.className = 'hover:bg-gray-700/50 transition-colors';
        row.innerHTML = `
            <td class="px-4 py-2 border-b border-gray-700">${student.student_number || '-'}</td>
            <td class="px-4 py-2 border-b border-gray-700">${student.email}</td>
            <td class="px-4 py-2 border-b border-gray-700">${student.last_name}</td>
            <td class="px-4 py-2 border-b border-gray-700">${student.first_name}</td>
            <td class="px-4 py-2 border-b border-gray-700">${student.middle_initial || '-'}</td>
            <td class="px-4 py-2 border-b border-gray-700">
                ${student.course}<br>
                <span class="text-sm text-gray-400">Year ${student.year}</span>
            </td>
            <td class="px-4 py-2 border-b border-gray-700">
                <span class="px-2 py-1 rounded text-sm ${student.graduating ? 'bg-green-500' : 'bg-blue-500'}">
                    ${student.graduating ? 'Graduating' : 'Regular'}
                </span>
            </td>
            <td class="px-4 py-2 border-b border-gray-700">${student.gender}</td>
            <td class="px-4 py-2 border-b border-gray-700">
                <div class="flex gap-2">
                    <button data-student-id="${student.id}" class="edit-student-btn px-3 py-1 bg-yellow-500 hover:bg-yellow-600 text-white rounded transition-colors">
                        Edit
                    </button>
                    <button data-student-id="${student.id}" class="delete-student-btn px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded transition-colors">
                        Delete
                    </button>
                </div>
            </td>
        `;
        
        // Add event listeners
        const editBtn = row.querySelector('.edit-student-btn');
        const deleteBtn = row.querySelector('.delete-student-btn');
        
        editBtn.addEventListener('click', () => editStudent(student.id));
        deleteBtn.addEventListener('click', () => deleteStudent(student.id));
        
        studentsTableBody.appendChild(row);
    });
}

// Edit student
window.editStudent = function(id) {
    const student = students.find(s => s.id === id);
    if (!student) return;

    studentModal.classList.remove('hidden');
    modalTitle.textContent = 'Edit Student';
    
    // Fill form with student data
    document.getElementById('studentId').value = student.id;
    document.getElementById('email').value = student.email;
    document.getElementById('lastName').value = student.last_name;
    document.getElementById('firstName').value = student.first_name;
    document.getElementById('middleInitial').value = student.middle_initial || '';
    document.getElementById('course').value = student.course;
    document.getElementById('section').value = student.section || '';
    document.getElementById('year').value = student.year;
    document.getElementById('gender').value = student.gender;
    document.getElementById('contact_number').value = student.contact_number || '';
    document.getElementById('address').value = student.address || '';
    document.getElementById('city').value = student.city || '';
    document.getElementById('province').value = student.province || '';
    document.getElementById('graduatingStatus').textContent = student.graduating ? 'Graduating' : 'Regular';
};

// Delete student
window.deleteStudent = async function(id) {
    if (!confirm('Are you sure you want to delete this student?')) return;

    try {
        const response = await fetch(`/api/students/${id}/`, {
            method: 'DELETE',
            headers: {
                'X-CSRFToken': csrftoken
            },
            credentials: 'same-origin'
        });

        if (!response.ok) {
            throw new Error('Failed to delete student');
        }

        await fetchStudents();
    } catch (error) {
        console.error('Error deleting student:', error);
        alert('Failed to delete student');
    }
};

// Submit edit form
function setupFormSubmit() {
    if (!studentForm) return;
    studentForm.onsubmit = async function(e) {
        e.preventDefault();
        const id = document.getElementById('studentId').value;
    
        const formData = {
            last_name: document.getElementById('lastName').value,
            first_name: document.getElementById('firstName').value,
            middle_initial: document.getElementById('middleInitial').value,
            year: parseInt(document.getElementById('year').value),
            section: document.getElementById('section').value,
            gender: document.getElementById('gender').value,
            contact_number: document.getElementById('contact_number').value,
            address: document.getElementById('address').value,
            city: document.getElementById('city').value,
            province: document.getElementById('province').value
        };

        try {
            const response = await fetch(`/api/students/${id}/`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRFToken': csrftoken
                },
                credentials: 'same-origin',
                body: JSON.stringify(formData)
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.detail || 'Failed to update student');
            }

            studentModal.classList.add('hidden');
            await fetchStudents();
        } catch (error) {
            console.error('Error updating student:', error);
            alert(error.message);
        }
    };
};

// Export functions setup
function setupExportHandlers() {
    // Check if required libraries are loaded
    const checkLibraries = () => {
        const missing = [];
        if (typeof XLSX === 'undefined') missing.push('XLSX (Excel export)');
        if (typeof docx === 'undefined') missing.push('docx (Word export)');
        if (typeof saveAs === 'undefined') missing.push('FileSaver');
        return missing;
    };

    // Excel Export Handler
    if (exportExcelBtn) {
        exportExcelBtn.onclick = function() {
            try {
                console.log('Starting Excel export...');
                
                // Verify XLSX is loaded
                if (!window.XLSX) {
                    throw new Error('Excel export library (XLSX) not loaded. Try refreshing the page.');
                }

                // Check for data
                if (!students || !students.length) {
                    alert('No student data available to export');
                    return;
                }

                console.log(`Preparing Excel export for ${students.length} students...`);

                // Prepare worksheet data
                const ws_data = [
                    ['Student Number', 'Email', 'Last Name', 'First Name', 'Middle Initial', 'Course', 'Year', 'Status', 'Gender'],
                    ...students.map(s => [
                        s.student_number || '-',
                        s.email || '-',
                        s.last_name || '-',
                        s.first_name || '-',
                        s.middle_initial || '-',
                        s.course || '-',
                        s.year || '-',
                        s.graduating ? 'Graduating' : 'Regular',
                        s.gender || '-'
                    ])
                ];

                // Create workbook and worksheet
                const wb = window.XLSX.utils.book_new();
                const ws = window.XLSX.utils.aoa_to_sheet(ws_data);

                // Add worksheet to workbook
                window.XLSX.utils.book_append_sheet(wb, ws, 'Students');

                // Save file
                const fileName = `students_${new Date().toISOString().split('T')[0]}.xlsx`;
                window.XLSX.writeFile(wb, fileName);
                console.log('Excel export completed:', fileName);

            } catch (error) {
                console.error('Excel Export Error:', error);
                alert(`Failed to export Excel file: ${error.message}`);
            }
        };
    }

    // Word Export Handler
    if (exportWordBtn) {
        exportWordBtn.onclick = async function() {
            try {
                console.log('Starting Word export...');
                
                // Verify libraries are loaded
                if (!window.docx) {
                    throw new Error('Word export library (docx) not loaded. Try refreshing the page.');
                }
                if (!window.saveAs) {
                    throw new Error('FileSaver library not loaded. Try refreshing the page.');
                }

                // Check for data
                if (!students || !students.length) {
                    alert('No student data available to export');
                    return;
                }

                console.log(`Preparing Word export for ${students.length} students...`);

                // Create document using the global docx object
                const doc = new window.docx.Document({
                    sections: [{
                        properties: {},
                        children: [
                            new window.docx.Paragraph({
                                text: 'Student Registry',
                                heading: window.docx.HeadingLevel.HEADING_1,
                                spacing: { after: 200 }
                            }),
                            new window.docx.Table({
                                rows: [
                                    new window.docx.TableRow({
                                        children: [
                                            'Student Number', 'Email', 'Name', 'Course', 'Year', 'Status', 'Gender'
                                        ].map(header => new window.docx.TableCell({
                                            children: [new window.docx.Paragraph(header)],
                                            width: { size: 100 / 7, type: window.docx.WidthType.PERCENTAGE }
                                        }))
                                    }),
                                    ...students.map(s => new window.docx.TableRow({
                                        children: [
                                            s.student_number || '-',
                                            s.email || '-',
                                            `${s.last_name || ''}, ${s.first_name || ''} ${s.middle_initial || ''}`.trim() || '-',
                                            s.course || '-',
                                            `Year ${s.year || '-'}`,
                                            s.graduating ? 'Graduating' : 'Regular',
                                            s.gender || '-'
                                        ].map(text => new window.docx.TableCell({
                                            children: [new window.docx.Paragraph(text)],
                                            width: { size: 100 / 7, type: window.docx.WidthType.PERCENTAGE }
                                        }))
                                    }))
                                ]
                            })
                        ]
                    }]
                });

                console.log('Generating Word document...');
                
                // Generate and save file
                const blob = await docx.Packer.toBlob(doc);
                const fileName = `students_${new Date().toISOString().split('T')[0]}.docx`;
                saveAs(blob, fileName);
                console.log('Word export completed:', fileName);

            } catch (error) {
                console.error('Word Export Error:', error);
                alert(`Failed to export Word file: ${error.message}`);
            }
        };
    }

    // Log export buttons status
    console.log('Export handlers initialized:', {
        excel: !!exportExcelBtn,
        word: !!exportWordBtn,
        missingLibraries: checkLibraries()
    });
}

// Initialize everything once DOM is loaded
document.addEventListener('DOMContentLoaded', async () => {
    // Initialize DOM elements
    initializeElements();

    // Ensure all elements are available
    if (!studentsTableBody || !studentForm || !studentModal) {
        console.error('Required DOM elements not found');
        return;
    }

    // Setup all event handlers
    setupFormSubmit();
    setupExportHandlers();

    // Configure refresh and close buttons
    if (refreshBtn) {
        refreshBtn.onclick = () => fetchStudents(true);
    }
    
    if (closeModalBtn) {
        closeModalBtn.onclick = () => studentModal.classList.add('hidden');
    }

    // Load initial data
    if (window.initialStudents && Array.isArray(window.initialStudents)) {
        students = window.initialStudents;
        renderStudents();
    }

    // Fetch latest data from server
    await fetchStudents(true);

    // Start auto-refresh if everything is working
    startAutoRefresh();

    // Add debug info
    console.log('Admin panel initialized:', {
        studentsCount: students.length,
        elementsFound: {
            table: !!studentsTableBody,
            form: !!studentForm,
            modal: !!studentModal,
            refreshBtn: !!refreshBtn,
            exportBtns: !!(exportExcelBtn && exportWordBtn)
        }
    });
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    if (refreshInterval) {
        clearInterval(refreshInterval);
    }
});
