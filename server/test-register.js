const axios = require('axios');

async function testRegister() {
    try {
        const response = await axios.post('http://localhost:3000/api/auth/register', {
            username: 'testadmin_' + Date.now(),
            password: 'password123'
        });
        console.log('Response:', response.data);
    } catch (error) {
        console.error('Error:', error.response ? error.response.data : error.message);
    }
}

testRegister();
