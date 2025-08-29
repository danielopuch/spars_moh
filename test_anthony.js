const UserAuth = require('./user_auth');

async function testAnthony() {
    const auth = new UserAuth();
    console.log('🔐 Testing Anthony user authentication...\n');

    const result = await auth.authenticate('anthony', 'anthony');
    if (result.success) {
        console.log('✅ Anthony login successful!');
        console.log('👤 User Details:');
        console.log('   Username:', result.user.username);
        console.log('   Email:', result.user.email);
        console.log('   Role:', result.user.role);
        console.log('   Facility:', result.user.facility.HealthFacilityName);
        console.log('   District:', result.user.facility.District);
        console.log('   Region:', result.user.facility.Region);
        console.log('   Level of Care:', result.user.facility.LevelOfCare);

        // Get facility dashboard
        const dashboard = await auth.getFacilityDashboard(result.user.id);
        if (dashboard.success) {
            console.log('\n📊 Facility Dashboard:');
            console.log('   Ownership:', dashboard.dashboard.ownership);
            console.log('   SPARS Implementation:', dashboard.dashboard.implementation.spars || 'Not implemented');
            console.log('   ARV Accredited:', dashboard.dashboard.accreditations.arv);
            console.log('   TB Accredited:', dashboard.dashboard.accreditations.tb);
            console.log('   Contact:', dashboard.dashboard.contact.inCharge, '(' + dashboard.dashboard.contact.inChargePhone + ')');
        }

        // Create session
        const sessionId = await auth.createSession(result.user.id);
        console.log('\n🔑 Session created:', sessionId);

        // Logout
        await auth.logout(sessionId);
        console.log('👋 Session logged out successfully');
    } else {
        console.log('❌ Login failed:', result.message);
    }

    auth.close();
}

testAnthony();
