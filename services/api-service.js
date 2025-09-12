const axios = require('axios');
const authService = require('./auth-service');

/**
 * Call the private endpoint - protected by the authentication middleware
 */
async function getPrivateData() {
    const result = await axios.get('http://localhost:3000/private', {
        headers: {
            'Authorization': `Bearer ${authService.getAccessToken()}`,
        },
    });
    return result.data;
}

module.exports = {
    getPrivateData,
}