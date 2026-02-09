let allPatients = [];
let currentSortField = 'age';
let currentOrder = 'asc';

// Load patients on page load
document.addEventListener('DOMContentLoaded', () => {
    loadPatients();
});

// Load patients from API
async function loadPatients() {
    try {
        const response = await fetch('/view');
        if (!response.ok) {
            throw new Error('Failed to fetch patients');
        }
        allPatients = await response.json();
        displayPatients(allPatients);
        updateStats(allPatients);
    } catch (error) {
        console.error('Error:', error);
        document.getElementById('tableBody').innerHTML = '<tr class="loading"><td colspan="7">Error loading patients</td></tr>';
    }
}

// Display patients in table
function displayPatients(patients) {
    const tableBody = document.getElementById('tableBody');
    
    if (patients.length === 0) {
        tableBody.innerHTML = '<tr class="loading"><td colspan="7">No patients found</td></tr>';
        return;
    }

    tableBody.innerHTML = patients.map(patient => `
        <tr>
            <td><strong>${patient.id}</strong></td>
            <td>${patient.name}</td>
            <td>${patient.age}</td>
            <td>${patient.height}</td>
            <td>${patient.weight}</td>
            <td>${(patient.bmi || 0).toFixed(2)}</td>
            <td>${getBMIStatus(patient.bmi)}</td>
        </tr>
    `).join('');
}

// Get BMI status badge
function getBMIStatus(bmi) {
    bmi = parseFloat(bmi) || 0;
    let status = '';
    let statusClass = '';

    if (bmi < 18.5) {
        status = 'Underweight';
        statusClass = 'bmi-underweight';
    } else if (bmi < 25) {
        status = 'Normal';
        statusClass = 'bmi-normal';
    } else if (bmi < 30) {
        status = 'Overweight';
        statusClass = 'bmi-overweight';
    } else {
        status = 'Obese';
        statusClass = 'bmi-obese';
    }

    return `<span class="bmi-status ${statusClass}">${status}</span>`;
}

// Sort patients
async function sortPatients(field, button) {
    currentSortField = field;
    
    // Mark button as active
    document.querySelectorAll('.btn-sort').forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    try {
        const response = await fetch(`/sort?sort_by=${field}&order=${currentOrder}`);
        if (!response.ok) {
            throw new Error('Failed to sort patients');
        }
        allPatients = await response.json();
        displayPatients(allPatients);
    } catch (error) {
        console.error('Error:', error);
        alert('Error sorting patients: ' + error.message);
    }
}

// Set order (asc/desc)
function setOrder(order, button) {
    currentOrder = order;
    
    // Mark button as active
    document.querySelectorAll('.btn-order').forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    // Re-sort with new order
    if (currentSortField) {
        sortPatients(currentSortField, document.querySelector(`.btn-sort[onclick*="${currentSortField}"]`));
    }
}

// Reset sort
function resetSort() {
    currentSortField = 'age';
    currentOrder = 'asc';
    document.querySelectorAll('.btn-sort').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.btn-order').forEach(btn => btn.classList.remove('active'));
    
    // Set defaults as active
    document.querySelector('.btn-sort[onclick*="age"]').classList.add('active');
    document.querySelector('.btn-order[onclick*="asc"]').classList.add('active');
    
    loadPatients();
    document.getElementById('searchInput').value = '';
}

// Search patients
function searchPatients() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const rows = document.querySelectorAll('#patientTable tbody tr');

    rows.forEach(row => {
        if (row.classList.contains('loading')) return;
        
        const text = row.textContent.toLowerCase();
        if (text.includes(searchTerm)) {
            row.classList.remove('hidden');
        } else {
            row.classList.add('hidden');
        }
    });
}

// Update statistics
function updateStats(patients) {
    if (patients.length === 0) {
        document.getElementById('totalPatients').textContent = '0';
        document.getElementById('avgAge').textContent = '0';
        document.getElementById('avgBMI').textContent = '0';
        document.getElementById('avgWeight').textContent = '0';
        return;
    }

    const totalPatients = patients.length;
    const avgAge = (patients.reduce((sum, p) => sum + p.age, 0) / totalPatients).toFixed(1);
    const avgBMI = (patients.reduce((sum, p) => sum + (p.bmi || 0), 0) / totalPatients).toFixed(2);
    const avgWeight = (patients.reduce((sum, p) => sum + p.weight, 0) / totalPatients).toFixed(1);

    document.getElementById('totalPatients').textContent = totalPatients;
    document.getElementById('avgAge').textContent = avgAge;
    document.getElementById('avgBMI').textContent = avgBMI;
    document.getElementById('avgWeight').textContent = avgWeight + ' kg';
}
