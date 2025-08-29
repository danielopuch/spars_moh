// Test admin login directly
const http = require('http');

console.log('🔐 Testing admin login credentials...\n');

const postData = JSON.stringify({
    username: 'admin',
    password: 'Admin123!'
});

const options = {
    hostname: 'localhost',
    port: 3002,
    path: '/api/auth/login',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
    }
};

const req = http.request(options, (res) => {
    console.log(`📡 Status: ${res.statusCode} ${res.statusMessage}`);
    
    let data = '';
    res.on('data', (chunk) => {
        data += chunk;
    });
    
    res.on('end', () => {
        try {
            const response = JSON.parse(data);
            console.log('📦 Response:', JSON.stringify(response, null, 2));
            
            if (res.statusCode === 200 && response.token) {
                console.log('\n✅ SUCCESS! Admin login working!');
                console.log('🔑 Token received');
                console.log('👤 User info:', response.user);
            } else {
                console.log('\n❌ FAILED! Login did not succeed.');
            }
        } catch (error) {
            console.log('Raw response:', data);
            console.log('Error parsing JSON:', error.message);
        }
    });
});

req.on('error', (error) => {
    console.log('❌ Request error:', error.message);
});

req.write(postData);
req.end();
