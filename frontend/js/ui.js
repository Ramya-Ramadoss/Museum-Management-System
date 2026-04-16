/**
 * ui.js
 * Reusable UI Engine for tables, forms, messages, and component loading.
 */

const ui = {
    /**
     * Loads an HTML component into a specific container
     */
    loadComponent: async (path, containerId) => {
        try {
            const response = await fetch(path);
            if (!response.ok) throw new Error(`Could not load ${path}`);
            const html = await response.text();
            document.getElementById(containerId).innerHTML = html;
            return true;
        } catch (err) {
            console.error("Component load error:", err);
            return false;
        }
    },

    /**
     * Shows a feedback message alert
     */
    showMessage: (type, message) => {
        let container = document.getElementById('message-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'message-container';
            const pageContent = document.getElementById('page-content');
            if(pageContent) {
                 pageContent.insertBefore(container, pageContent.firstChild);
            }
        }
        
        const msgDiv = document.createElement('div');
        msgDiv.className = `message-box ${type}`;
        msgDiv.innerHTML = `
            <span>${message}</span>
            <span style="cursor:pointer; font-weight:bold;" onclick="this.parentElement.remove()">✕</span>
        `;
        
        container.appendChild(msgDiv);
        
        setTimeout(() => {
            if(msgDiv.parentElement) msgDiv.remove();
        }, 5000);
    },

    /**
     * Renders a styled table from a dataset
     */
    renderTable: (data, columns, containerId, config = {}) => {
        const container = document.getElementById(containerId);
        if (!container) return;

        if (!data || data.length === 0) {
            container.innerHTML = '<p style="color:var(--primary-color); font-weight:600;">No records found.</p>';
            return;
        }

        let html = `<div class="table-container"><table class="data-table"><thead><tr>`;
        
        columns.forEach(col => {
            html += `<th>${col.label || col.key}</th>`;
        });
        
        if (config.hasActions) {
            html += `<th>Actions</th>`;
        }
        html += `</tr></thead><tbody>`;

        data.forEach(row => {
            html += `<tr>`;
            columns.forEach(col => {
                const val = row[col.key] !== undefined && row[col.key] !== null ? row[col.key] : '';
                html += `<td>${val}</td>`;
            });
            
            if (config.hasActions) {
                const idAttr = row[config.idField];
                html += `
                    <td class="action-cell">
                        ${config.onUpdate ? `<button class="btn btn-primary btn-small" onclick="${config.onUpdate}('${idAttr}')">Edit</button>` : ''}
                        ${config.onDelete ? `<button class="btn btn-danger btn-small" onclick="${config.onDelete}('${idAttr}')">Delete</button>` : ''}
                    </td>
                `;
            }
            html += `</tr>`;
        });

        html += `</tbody></table></div>`;
        container.innerHTML = html;
    },

    /**
     * Optionally dynamically builds forms 
     * (Prefer hardcoded HTML forms for custom layouts, but fallback to this if needed)
     */
    renderForm: (fields, containerId) => {
       // utility left available if dynamically building large forms via JS
       const container = document.getElementById(containerId);
       let html = `<form id="dynamic-form">`;
       fields.forEach(field => {
            const required = field.required ? 'required' : '';
            html += `
            <div class="form-group ${field.fullWidth ? 'full-width' : ''}">
                <label>${field.label}</label>
                <input type="${field.type || 'text'}" class="form-control" name="${field.name}" ${required}>
            </div>`;
       });
       html += `<div class="form-actions"><button type="submit" class="btn btn-primary">Submit</button></div></form>`;
       container.innerHTML = html;
    }
};
