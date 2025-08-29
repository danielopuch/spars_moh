const UserAuth = require('./user_auth');

async function testAnthonyLogin() {
    const auth = new UserAuth();

    console.log('=== TESTING ANTHONY LOGIN ===\n');

    try {
        // Test login
        const result = await auth.authenticate('anthony', 'anthony');

        if (result.success) {
            console.log('✅ Login successful!');
            console.log(`User: ${result.user.username}`);
            console.log(`Email: ${result.user.email}`);
            console.log(`Role: ${result.user.role}`);
            console.log(`Facility: ${result.user.facility.HealthFacilityName}`);
            console.log(`District: ${result.user.facility.District}`);
            console.log(`Region: ${result.user.facility.Region}`);

            // Create session
            const sessionId = await auth.createSession(result.user.id);
            console.log(`Session created: ${sessionId}`);

            // Get facility dashboard
            const dashboard = await auth.getFacilityDashboard(result.user.id);
            if (dashboard.success) {
                console.log('\n📊 FACILITY DASHBOARD:');
                console.log(`Level of Care: ${dashboard.dashboard.levelOfCare}`);
                console.log(`Ownership: ${dashboard.dashboard.ownership}`);
                console.log(`SPARS Implementation: ${dashboard.dashboard.implementation.spars || 'Not implemented'}`);
                console.log(`ARV Accredited: ${dashboard.dashboard.accreditations.arv}`);
                console.log(`TB Accredited: ${dashboard.dashboard.accreditations.tb}`);
                console.log(`Laboratory Accredited: ${dashboard.dashboard.accreditations.laboratory}`);
                console.log(`In-charge: ${dashboard.dashboard.contact.inCharge}`);
                console.log(`Phone: ${dashboard.dashboard.contact.inChargePhone}`);
                console.log(`Location: ${dashboard.dashboard.location.latitude}, ${dashboard.dashboard.location.longitude}`);
            }

            // Logout
            await auth.logout(sessionId);
            console.log('\n👋 Logged out successfully!');

        } else {
            console.log('❌ Login failed:', result.message);
        }

    } catch (error) {
        console.error('❌ Error:', error.message);
    }

    auth.close();
}

// Run test
testAnthonyLogin();
