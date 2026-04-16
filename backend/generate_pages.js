const fs = require('fs');
const path = require('path');

const pagesDir = path.join(__dirname, '../frontend/pages');

// If folder doesn't exist, ignore (it should exist)
if (!fs.existsSync(pagesDir)) {
    fs.mkdirSync(pagesDir, { recursive: true });
}

// Reusable function to generate an entire HTML page 
function genPage(title, formId, fields) {
    let formHtml = fields.map(f => {
        let inputHtml = '';
        if (f.type === 'Dropdown') {
            const options = f.options || [''];
            inputHtml = `<select name="${f.name}" class="form-control" ${f.required ? 'required' : ''}>
                <option value="">${f.placeholder}</option>
                ${options.map(o => `<option value="${o}">${o}</option>`).join('')}
            </select>`;
        } else {
            const type = f.type === 'Number' ? 'number' : f.type === 'Email' ? 'email' : f.type === 'Date' ? 'date' : 'text';
            inputHtml = `<input type="${type}" name="${f.name}" class="form-control" placeholder="${f.placeholder}" ${f.required ? 'required' : ''}>`;
        }
        
        return `
        <div class="form-group">
            <label>${f.label}</label>
            ${inputHtml}
        </div>`;
    }).join('');

    const pageName = formId; 
    
    return `<div class="page-title">${title}</div>

<div class="module-section">
    <h2>Record ${title}</h2>
    <form id="${pageName}-form">
${formHtml}
        <div class="form-actions">
            <button type="submit" class="btn btn-primary">Save ${title}</button>
        </div>
    </form>
</div>

<div class="module-section">
    <h2>${title} Directory</h2>
    <div id="${pageName}-table-container">
        <p>Available pending backend connection for specific table schema.</p>
    </div>
</div>
`;
}

const definitions = {
    'museum': {
        title: 'Museum',
        fields: [
            {name: 'Museum_ID', label: 'Museum ID', placeholder: 'Enter Museum ID (e.g., 101)', type: 'Number', required: true},
            {name: 'Museum_Name', label: 'Museum Name', placeholder: 'Enter Museum Name', type: 'Text', required: true},
            {name: 'City', label: 'City', placeholder: 'Enter City', type: 'Text'},
            {name: 'Country', label: 'Country', placeholder: 'Enter Country', type: 'Text'}
        ]
    },
    'department': {
        title: 'Department',
        fields: [
            {name: 'Department_ID', label: 'Department ID', placeholder: 'Enter Department ID', type: 'Number', required: true},
            {name: 'Department_Name', label: 'Department Name', placeholder: 'Enter name', type: 'Text', required: true},
            {name: 'Floor_No', label: 'Floor No', placeholder: 'Enter floor number', type: 'Number'}
        ]
    },
    'employee': {
        title: 'Employee',
        fields: [
            {name: 'Emp_ID', label: 'Employee ID', placeholder: 'Enter Employee ID', type: 'Number', required: true},
            {name: 'First_Name', label: 'First Name', placeholder: 'Enter first name', type: 'Text', required: true},
            {name: 'Last_Name', label: 'Last Name', placeholder: 'Enter last name', type: 'Text', required: true},
            {name: 'Designation', label: 'Designation', placeholder: 'Enter designation', type: 'Text'},
            {name: 'Email', label: 'Email', placeholder: 'Enter email', type: 'Email'}
        ]
    },
    'employee_contact': {
        title: 'Employee Contact',
        fields: [
            {name: 'Emp_ID', label: 'Employee ID', placeholder: 'Select ID', type: 'Number', required: true},
            {name: 'Contact_No', label: 'Contact Number', placeholder: 'Enter contact number', type: 'Number', required: true}
        ]
    },
    'curator': {
        title: 'Curator',
        fields: [
            {name: 'Curator_ID', label: 'Curator ID', placeholder: 'Enter Curator ID', type: 'Number', required: true},
            {name: 'Experience_Years', label: 'Experience Years', placeholder: 'Enter experience', type: 'Number'},
            {name: 'Specialization', label: 'Specialization', placeholder: 'Enter specialization', type: 'Text'}
        ]
    },
    'artifact': {
        title: 'Artifact',
        fields: [
            {name: 'Artifact_ID', label: 'Artifact ID', placeholder: 'Enter Artifact ID', type: 'Number', required: true},
            {name: 'Artifact_Name', label: 'Artifact Name', placeholder: 'Enter artifact name', type: 'Text'},
            {name: 'Category', label: 'Category', placeholder: 'Select category', type: 'Dropdown', options: ['Painting', 'Sculpture', 'Weapon', 'Textile']}
        ]
    },
    'exhibition': {
        title: 'Exhibition',
        fields: [
            {name: 'Exhibition_ID', label: 'Exhibition ID', placeholder: 'Enter Exhibition ID', type: 'Number', required: true},
            {name: 'Exhibition_Name', label: 'Exhibition Name', placeholder: 'Enter exhibition name', type: 'Text'},
            {name: 'Theme', label: 'Theme', placeholder: 'Enter theme', type: 'Text'}
        ]
    },
    'artifact_exhibition': {
        title: 'Artifact Exhibition',
        fields: [
            {name: 'Artifact_ID', label: 'Artifact ID', placeholder: 'Select Artifact ID', type: 'Number', required: true},
            {name: 'Exhibition_ID', label: 'Exhibition ID', placeholder: 'Select Exhibition ID', type: 'Number', required: true},
            {name: 'Display_Position', label: 'Display Position', placeholder: 'Enter position', type: 'Text'}
        ]
    },
    'visitor': {
        title: 'Visitor',
        fields: [
            {name: 'Visitor_ID', label: 'Visitor ID', placeholder: 'Enter Visitor ID', type: 'Number', required: true},
            {name: 'Name', label: 'Name', placeholder: 'Enter visitor name', type: 'Text'},
            {name: 'Membership_Type', label: 'Membership Type', placeholder: 'Select membership', type: 'Dropdown', options: ['Basic', 'Premium']}
        ]
    },
    'visit_record': {
        title: 'Visit Record',
        fields: [
            {name: 'Visit_ID', label: 'Visit ID', placeholder: 'Enter Visit ID', type: 'Number', required: true},
            {name: 'Visitor_ID', label: 'Visitor ID', placeholder: 'Select Visitor ID', type: 'Number', required: true},
            {name: 'Date_of_Visit', label: 'Date of Visit', placeholder: 'Select visit date', type: 'Date'},
            {name: 'Rating', label: 'Rating', placeholder: 'Enter rating', type: 'Number'}
        ]
    },
    'donation': { 
        title: 'Donation Record',
        fields: [
            {name: 'Donation_No', label: 'Donation No', placeholder: 'Enter Donation Number', type: 'Number', required: true},
            {name: 'Donor_Name', label: 'Donor Name', placeholder: 'Enter donor name', type: 'Text'},
            {name: 'Amount', label: 'Amount', placeholder: 'Enter amount', type: 'Number'},
            {name: 'Donation_Date', label: 'Donation Date', placeholder: 'Select donation date', type: 'Date'}
        ]
    }
};

for (const [pageId, info] of Object.entries(definitions)) {
    const html = genPage(info.title, pageId, info.fields);
    fs.writeFileSync(path.join(pagesDir, pageId + '.html'), html);
    console.log('Generated ' + pageId + '.html');
}
