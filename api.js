const API_URL = 'http://localhost:3000/api';

const API = {
    async login(email, password) {
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Login failed');
        }
        return await response.json();
    },

    async signup(username, email, password, role) {
        const response = await fetch(`${API_URL}/signup`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, email, password, role })
        });
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Signup failed');
        }
        return await response.json();
    },

    async getDashboardStats() {
        const response = await fetch(`${API_URL}/dashboard/stats`);
        return await response.json();
    },

    async getInventory() {
        const response = await fetch(`${API_URL}/inventory`);
        return await response.json();
    },

    async addProduct(productData) {
        const response = await fetch(`${API_URL}/inventory`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(productData)
        });
        if (!response.ok) throw new Error('Failed to add product');
        return await response.json();
    },

    async updateProduct(id, productData) {
        const response = await fetch(`${API_URL}/inventory/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(productData)
        });
        if (!response.ok) throw new Error('Failed to update product');
        return await response.json();
    },

    async deleteProduct(id) {
        const response = await fetch(`${API_URL}/inventory/${id}`, {
            method: 'DELETE'
        });
        if (!response.ok) throw new Error('Failed to delete product');
        return await response.json();
    },

    async getUsers() {
        const response = await fetch(`${API_URL}/users`);
        return await response.json();
    }
};
