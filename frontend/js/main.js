/**
 * main.js
 * SPA Routing and Global Logic
 */

document.addEventListener('DOMContentLoaded', async () => {
    await ui.loadComponent('components/sidebar.html', 'sidebar-container');
    await ui.loadComponent('components/header.html', 'header-container');
    setupNavigation();
    loadPage('dashboard');
});

function setupNavigation() {
    const sidebar = document.getElementById('sidebar-container');
    sidebar.addEventListener('click', (e) => {
        if (e.target.classList.contains('nav-link')) {
            e.preventDefault();
            document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
            e.target.classList.add('active');
            const page = e.target.getAttribute('data-page');
            loadPage(page);
        }
    });
}

window.globalState = {
    currentModule: null
};

// Map of page names to their API endpoint resources and Table definitions
const MAP = {
    'museum': { api: 'museums', pk: 'Museum_ID', fields: ['Museum_ID', 'Museum_Name', 'City', 'Country'] },
    'department': { api: 'departments', pk: 'Department_ID', fields: ['Department_ID', 'Department_Name', 'Floor_No'] },
    'employee': { api: 'employees', pk: 'Emp_ID', fields: ['Emp_ID', 'First_Name', 'Last_Name', 'Designation'] },
    'employee_contact': { api: 'employee_contacts', pk: 'Emp_ID', fields: ['Emp_ID', 'Contact_No'] },
    'curator': { api: 'curators', pk: 'Curator_ID', fields: ['Curator_ID', 'Experience_Years', 'Specialization'] },
    'artifact': { api: 'artifacts', pk: 'Artifact_ID', fields: ['Artifact_ID', 'Artifact_Name', 'Category'] },
    'exhibition': { api: 'exhibitions', pk: 'Exhibition_ID', fields: ['Exhibition_ID', 'Exhibition_Name', 'Theme'] },
    'artifact_exhibition': { api: 'artifact_exhibitions', pk: 'Artifact_ID', fields: ['Artifact_ID', 'Exhibition_ID', 'Display_Position'] },
    'visitor': { api: 'visitors', pk: 'Visitor_ID', fields: ['Visitor_ID', 'Name', 'Membership_Type'] },
    'visit_record': { api: 'visit_records', pk: 'Visit_ID', fields: ['Visit_ID', 'Visitor_ID', 'Rating', 'Date_of_Visit'] },
    'donation': { api: 'donation_records', pk: 'Donation_No', fields: ['Donation_No', 'Donor_Name', 'Amount'] }
};

async function loadPage(pageName) {
    const contentDiv = document.getElementById('page-content');
    contentDiv.innerHTML = '<div class="loading-state">Loading...</div>';
    
    const headerTitle = document.getElementById('dynamic-header-title');
    if (headerTitle) {
        headerTitle.innerText = pageName.charAt(0).toUpperCase() + pageName.slice(1).replace('_', ' ') + ' Management';
    }

    try {
        const success = await ui.loadComponent(`pages/${pageName}.html`, 'page-content');
        if (success) {
            window.globalState.currentModule = pageName;
            
            if (pageName === 'dashboard') {
                initDashboard();
            } else if (MAP[pageName]) {
                initGenericModule(pageName);
            }
        }
    } catch (err) {
        contentDiv.innerHTML = `<div class="message-box error">Error loading page: ${err.message}</div>`;
    }
}

async function initDashboard() {
    try {
        const [museums, artifacts, visitors] = await Promise.all([
            api.getData('/museums').catch(() => ([])),
            api.getData('/artifacts').catch(() => ([])),
            api.getData('/visitors').catch(() => ([]))
        ]);
        
        document.getElementById('stat-museums').innerText = museums ? museums.length : 0;
        document.getElementById('stat-artifacts').innerText = artifacts ? artifacts.length : 0;
        document.getElementById('stat-visitors').innerText = visitors ? visitors.length : 0;
    } catch (e) {
        console.warn("Could not fetch dashboard stats.");
    }
}

// GENERIC MODULE INITIALIZER
function initGenericModule(pageName) {
    const config = MAP[pageName];
    fetchTableData(pageName);

    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const submitBtn = form.querySelector('button[type="submit"]');
            if (submitBtn) submitBtn.disabled = true;

            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());

            try {
                await api.postData(`/${config.api}`, data);
                ui.showMessage('success', 'Record added successfully!');
                form.reset();
                fetchTableData(pageName);
            } catch (err) {
                ui.showMessage('error', err.message);
            } finally {
                if (submitBtn) submitBtn.disabled = false;
            }
        });
    }
}

async function fetchTableData(pageName) {
    const config = MAP[pageName];
    const containerId = `${pageName}-table-container`;
    
    try {
        const data = await api.getData(`/${config.api}`);
        if(data && data.length > 0) {
            // Read columns dynamically if available or fallback to mapped fields
            const displayFields = config.fields.map(k => ({ key: k, label: k.replace(/_/g, ' ') }));
            
            ui.renderTable(data, displayFields, containerId, {
                hasActions: true,
                idField: config.pk,
                onDelete: 'deleteRecord'
            });
        } else {
            document.getElementById(containerId).innerHTML = '<p>No records found.</p>';
        }
    } catch (err) {
        document.getElementById(containerId).innerHTML = `<div class="message-box error">Could not load records: ${err.message}</div>`;
    }
}

window.deleteRecord = async (id) => {
    if (!confirm('Are you sure you want to delete this record?')) return;
    const pageName = window.globalState.currentModule;
    const config = MAP[pageName];
    try {
        await api.deleteData(`/${config.api}/${id}`);
        ui.showMessage('success', 'Record deleted.');
        fetchTableData(pageName);
    } catch (err) {
        ui.showMessage('error', err.message);
    }
};
