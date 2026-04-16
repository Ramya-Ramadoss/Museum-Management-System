/**
 * api.js
 * Centralized API handler. All network calls go through here.
 */

async function handleResponse(response) {
    if (!response.ok) {
        let errStr = "API Error";
        try {
            const errData = await response.json();
            errStr = errData.error || errData.message || `HTTP ${response.status} Error`;
        } catch(e) {
            errStr = `HTTP ${response.status} Error`;
        }
        throw new Error(errStr);
    }
    
    // Handle 204 No Content
    if (response.status === 204) return null;
    
    const text = await response.text();
    return text ? JSON.parse(text) : null;
}

const api = {
    getData: async (endpoint) => {
        try {
            const response = await fetch(`${CONFIG.BASE_URL}${endpoint}`);
            return await handleResponse(response);
        } catch (error) {
            console.error(`[GET] Error fetching ${endpoint}:`, error);
            throw error;
        }
    },
    
    postData: async (endpoint, data) => {
        try {
            const response = await fetch(`${CONFIG.BASE_URL}${endpoint}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });
            return await handleResponse(response);
        } catch (error) {
            console.error(`[POST] Error to ${endpoint}:`, error);
            throw error;
        }
    },
    
    updateData: async (endpoint, data) => {
        try {
            const response = await fetch(`${CONFIG.BASE_URL}${endpoint}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });
            return await handleResponse(response);
        } catch (error) {
            console.error(`[PUT] Error updating ${endpoint}:`, error);
            throw error;
        }
    },
    
    deleteData: async (endpoint) => {
        try {
            const response = await fetch(`${CONFIG.BASE_URL}${endpoint}`, {
                method: 'DELETE'
            });
            return await handleResponse(response);
        } catch (error) {
            console.error(`[DELETE] Error deleting ${endpoint}:`, error);
            throw error;
        }
    }
};
