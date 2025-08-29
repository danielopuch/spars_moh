const http = require('http');

function testLogin(username, password) {
  const postData = JSON.stringify({
    username: username,
    password: password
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

  const req = http.request(options, (res) => {
    let data = '';

    res.on('data', (chunk) => {
      data += chunk;
    });

    res.on('end', () => {
      console.log(`\n🔐 Testing login for: ${username}`);
      console.log(`Status: ${res.statusCode}`);

      try {
        const response = JSON.parse(data);
        if (res.statusCode === 200) {
          console.log('✅ Login successful!');
          console.log('👤 User:', response.user.username);
          console.log('🔑 Role:', response.user.role);
          console.log('📧 Email:', response.user.email);
        } else {
          console.log('❌ Login failed:', response.error);
        }
      } catch (error) {
        console.log('❌ Error parsing response:', error.message);
        console.log('Raw response:', data);
      }
    });
  });

  req.on('error', (error) => {
    console.error('❌ Request error:', error.message);
  });

  req.write(postData);
  req.end();
}

// Test different users
setTimeout(() => testLogin('anthony', 'anthony'), 1000);
setTimeout(() => testLogin('admin', 'Admin123!'), 2000);
setTimeout(() => testLogin('facility_user1', 'Facility123!'), 3000);
