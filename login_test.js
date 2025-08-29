const UserAuth = require('./user_auth');
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log('=== SPARS LOGIN SYSTEM ===\n');

rl.question('Enter username: ', (username) => {
    rl.question('Enter password: ', async (password) => {
        console.log('\n🔐 Authenticating...\n');

        const auth = new UserAuth();

        try {
            const result = await auth.authenticate(username, password);

            if (result.success) {
                console.log('✅ LOGIN SUCCESSFUL!');
                console.log(`Welcome, ${result.user.username}!`);
                console.log(`Email: ${result.user.email}`);
                console.log(`Role: ${result.user.role}`);
                console.log(`Facility: ${result.user.facility.HealthFacilityName}`);
                console.log(`District: ${result.user.facility.District}`);
                console.log(`Region: ${result.user.facility.Region}`);

                // Create session
                const sessionId = await auth.createSession(result.user.id);
                console.log(`\nSession created: ${sessionId}`);

                // Show facility dashboard
                const dashboard = await auth.getFacilityDashboard(result.user.id);
                if (dashboard.success) {
                    console.log('\n📊 FACILITY DASHBOARD:');
                    console.log(`Level of Care: ${dashboard.dashboard.levelOfCare}`);
                    console.log(`Ownership: ${dashboard.dashboard.ownership}`);
                    console.log(`SPARS Implementation: ${dashboard.dashboard.implementation.spars || 'Not implemented'}`);
                    console.log(`ARV Accredited: ${dashboard.dashboard.accreditations.arv}`);
                    console.log(`TB Accredited: ${dashboard.dashboard.accreditations.tb}`);
                    console.log(`In-charge: ${dashboard.dashboard.contact.inCharge}`);
                }

                // Logout
                await auth.logout(sessionId);
                console.log('\n👋 Session ended. You can now access your facility dashboard!');

            } else {
                console.log('❌ LOGIN FAILED!');
                console.log(`Error: ${result.message}`);
                console.log('\n💡 Please check your credentials and try again.');
                console.log('   Available users: admin, anthony, facility_user1, facility_user2, facility_user3, facility_user4');
            }

        } catch (error) {
            console.error('❌ Error:', error.message);
        }

        auth.close();
        rl.close();
    });
});
