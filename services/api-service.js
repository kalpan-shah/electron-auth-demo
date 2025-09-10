const axios = require('axios');
const authService = require('./auth-service');

/**
 * triggers an HTTP call to the API and passes the Bearer token in the headers to perform the authentication.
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