const http = require('http');

// Test admin credentials
const testAdminLogin = () => {
    const postData = JSON.stringify({
        username: 'admin',
        password: 'Admin123!'
    });

    const options = {
        hostname: 'localhost',
        port: 3001,
        path: '/api/auth/login',
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Content-Length': Buffer.byteLength(postData)
        }
    };

    console.log('🔍 Testing admin credentials against backend API...\n');

    const req = http.request(options, (res) => {
        console.log(`📡 Response Status: ${res.statusCode} ${res.statusMessage}`);
        console.log('📄 Response Headers:', JSON.stringify(res.headers, null, 2));

        let data = '';
        res.on('data', (chunk) => {
            data += chunk;
        });

        res.on('end', () => {
            console.log('\n📦 Response Body:');
            try {
                const responseData = JSON.parse(data);
                console.log(JSON.stringify(responseData, null, 2));
                
                if (res.statusCode === 200 && responseData.token) {
                    console.log('\n✅ SUCCESS! Admin login working correctly!');
                    console.log('🔑 Token received:', responseData.token.substring(0, 20) + '...');
                    console.log('👤 User data:', {
                        id: responseData.user?.id,
                        username: responseData.user?.username,
                        role: responseData.user?.role,
                        email: responseData.user?.email
                    });
                } else {
                    console.log('\n❌ FAILED! Admin login not working.');
                    console.log('🔍 Check the response above for details.');
                }
            } catch (error) {
                console.log('Raw response:', data);
                console.log('❌ Error parsing JSON response:', error.message);
            }
        });
    });

    req.on('error', (error) => {
        console.log('❌ Request error:', error.message);
        console.log('💡 Make sure the backend server is running on http://localhost:3001');
    });

    req.write(postData);
    req.end();
};

// Run the test
testAdminLogin();
