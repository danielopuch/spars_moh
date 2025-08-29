// Simple test to verify admin credentials work
import fetch from 'node-fetch';

async function testAdminLogin() {
    try {
        console.log('🔍 Testing admin credentials...\n');
        
        const response = await fetch('http://localhost:3001/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                username: 'admin',
                password: 'Admin123!'
            })
        });

        console.log(`📡 Response Status: ${response.status} ${response.statusText}`);
        
        const data = await response.json();
        console.log('📦 Response Data:', JSON.stringify(data, null, 2));

        if (response.ok && data.token) {
            console.log('\n✅ SUCCESS! Admin login working correctly!');
            console.log('🔑 Token received');
            console.log('👤 User role:', data.user?.role);
        } else {
            console.log('\n❌ FAILED! Admin login not working.');
        }
        
    } catch (error) {
        console.log('❌ Error:', error.message);
        console.log('💡 Make sure backend server is running on port 3001');
    }
}

testAdminLogin();
