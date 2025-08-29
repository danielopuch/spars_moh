const http = require('http');

// Test basic server connectivity
console.log('🔍 Testing backend server connectivity...\n');

// Test health endpoint
const testHealth = () => {
    return new Promise((resolve, reject) => {
        const req = http.get('http://localhost:3001/health', (res) => {
            console.log(`📡 Health endpoint status: ${res.statusCode}`);
            
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                console.log('📦 Health response:', data);
                resolve(res.statusCode === 200);
            });
        });
        
        req.on('error', (error) => {
            console.log('❌ Health check failed:', error.message);
            reject(error);
        });
        
        req.setTimeout(5000, () => {
            console.log('❌ Health check timeout');
            req.destroy();
            reject(new Error('Timeout'));
        });
    });
};

// Test login endpoint
const testLogin = () => {
    return new Promise((resolve, reject) => {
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
            },
            timeout: 5000
        };

        const req = http.request(options, (res) => {
            console.log(`📡 Login endpoint status: ${res.statusCode}`);
            
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                console.log('📦 Login response:', data);
                resolve(res.statusCode);
            });
        });

        req.on('error', (error) => {
            console.log('❌ Login test failed:', error.message);
            reject(error);
        });

        req.on('timeout', () => {
            console.log('❌ Login test timeout');
            req.destroy();
            reject(new Error('Timeout'));
        });

        req.write(postData);
        req.end();
    });
};

// Run tests
async function runTests() {
    try {
        await testHealth();
        console.log('✅ Health check passed\n');
        
        await testLogin();
        console.log('✅ Login test completed');
        
    } catch (error) {
        console.log('❌ Tests failed:', error.message);
        console.log('\n💡 Troubleshooting steps:');
        console.log('1. Check if backend server is running: npm run dev');
        console.log('2. Check if port 3001 is available: netstat -ano | findstr :3001');
        console.log('3. Check backend server logs for errors');
    }
}

runTests();
