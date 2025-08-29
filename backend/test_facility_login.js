import axios from 'axios';

const BASE_URL = 'http://localhost:3002/api';

async function testFacilityLogin() {
    try {
        console.log('🔐 Testing facility user login...');
        
        // Login with facility user
        const loginResponse = await axios.post(`${BASE_URL}/auth/login`, {
            username: 'facility_user_plain',
            password: 'facility123'
        });
        
        console.log('✅ Login successful!');
        const token = loginResponse.data.token;
        
        // Test profile endpoint
        console.log('\n📋 Testing profile endpoint...');
        const profileResponse = await axios.get(`${BASE_URL}/users/profile`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        console.log('✅ Profile data retrieved!');
        console.log('\n🏥 Facility User Profile:');
        console.log('----------------------------------------');
        console.log('Username:', profileResponse.data.user.username);
        console.log('Email:', profileResponse.data.user.email);
        console.log('Role:', profileResponse.data.user.role);
        console.log('Health Facility:', profileResponse.data.user.health_facility_name);
        
        if (profileResponse.data.facility) {
            console.log('\n🎯 Facility Details for Pre-population:');
            console.log('----------------------------------------');
            console.log('DHIS2 Region:', profileResponse.data.facility.Region);
            console.log('District:', profileResponse.data.facility.District);
            console.log('Health Sub District:', profileResponse.data.facility.HealthSubDistrict);
            console.log('Health Facility:', profileResponse.data.facility.HealthFacilityName);
            console.log('Level of Care:', profileResponse.data.facility.LevelOfCare);
            console.log('Ownership:', profileResponse.data.facility.Ownership);
            console.log('Name of In-charge:', profileResponse.data.facility.InChargeName);
            console.log('In-charge Phone Number:', profileResponse.data.facility.InChargeContactNo);
        } else {
            console.log('❌ No facility data found');
        }
        
    } catch (error) {
        console.error('❌ Error:', error.response?.data || error.message);
    }
}

testFacilityLogin();
