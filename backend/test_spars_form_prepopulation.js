import axios from 'axios';

const BASE_URL = 'http://localhost:3002/api';

async function testSPARSFormPrePopulation() {
    try {
        console.log('🎯 Testing SPARS Form Pre-population Flow...\n');
        
        // Step 1: Login as facility user
        console.log('1️⃣ Logging in as facility user...');
        const loginResponse = await axios.post(`${BASE_URL}/auth/login`, {
            username: 'facility_user_plain',
            password: 'facility123'
        });
        
        console.log('✅ Login successful!');
        const token = loginResponse.data.token;
        
        // Step 2: Get profile with facility data
        console.log('\n2️⃣ Fetching user profile with facility data...');
        const profileResponse = await axios.get(`${BASE_URL}/users/profile`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        const user = profileResponse.data.user;
        const facility = profileResponse.data.facility;
        
        console.log('✅ Profile data retrieved!');
        console.log('\n👤 User Information:');
        console.log(`   Username: ${user.username}`);
        console.log(`   Email: ${user.email}`);
        console.log(`   Role: ${user.role}`);
        console.log(`   Facility UID: ${user.facility_uid}`);
        
        // Step 3: Validate facility data for SPARS form pre-population
        console.log('\n🏥 Facility Data for SPARS Form Pre-population:');
        console.log('================================================');
        
        if (facility) {
            const fieldsMapping = {
                'DHIS2 Region': facility.Region,
                'District': facility.District,
                'Health Sub District': facility.HealthSubDistrict,
                'Health Facility': facility.HealthFacilityName,
                'Level of Care': facility.LevelOfCare,
                'Ownership': facility.Ownership,
                'Name of In-charge': facility.InChargeName,
                'In-charge Phone Number': facility.InChargeContactNo
            };
            
            Object.entries(fieldsMapping).forEach(([label, value]) => {
                const status = value ? '✅' : '❌';
                console.log(`   ${status} ${label}: ${value || 'N/A'}`);
            });
            
            // Summary
            const populatedFields = Object.values(fieldsMapping).filter(val => val).length;
            const totalFields = Object.keys(fieldsMapping).length;
            
            console.log('\n📊 Pre-population Summary:');
            console.log(`   Fields that can be pre-populated: ${populatedFields}/${totalFields}`);
            console.log(`   Completion rate: ${Math.round((populatedFields/totalFields)*100)}%`);
            
            if (populatedFields === totalFields) {
                console.log('\n🎉 SUCCESS: All required facility fields are available for pre-population!');
            } else {
                console.log(`\n⚠️  WARNING: ${totalFields - populatedFields} fields are missing data`);
            }
            
        } else {
            console.log('❌ No facility data found - user may not be assigned to a facility');
        }
        
        // Step 4: Simulate frontend form behavior
        console.log('\n4️⃣ Frontend Form Behavior Simulation:');
        console.log('=====================================');
        
        if (user.role === 'Facility User' && facility) {
            console.log('✅ User is a Facility User with assigned facility');
            console.log('✅ Form fields will be pre-populated and read-only');
            console.log('✅ User can proceed directly to data entry sections');
        } else if (user.role === 'Facility User' && !facility) {
            console.log('⚠️  User is a Facility User but no facility assigned');
            console.log('⚠️  Form fields will remain editable');
        } else {
            console.log('ℹ️  User is not a Facility User');
            console.log('ℹ️  Form fields will remain editable for manual entry');
        }
        
    } catch (error) {
        console.error('❌ Error:', error.response?.data || error.message);
    }
}

testSPARSFormPrePopulation();
