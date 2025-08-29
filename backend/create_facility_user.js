import database from './src/models/database.js';
import bcrypt from 'bcrypt';

async function createFacilityUser() {
    try {
        console.log('🔄 Creating facility user with credentials...');
        
        // Hash password
        const hashedPassword = await bcrypt.hash('facility123', 10);
        
        // Get a sample facility
        const facility = await database.get(`
            SELECT DHIS2FacilityUID, HealthFacilityName, District, Region, Ownership, LevelOfCare, InChargeName, InChargeContactNo
            FROM spars_facilities 
            WHERE HealthFacilityName LIKE '%HC III%' 
            LIMIT 1
        `);
        
        if (!facility) {
            console.error('❌ No facility found');
            return;
        }
        
        console.log('🏥 Selected facility:', facility.HealthFacilityName);
        
        // Create user
        const result = await database.run(`
            INSERT INTO users (username, email, password_hash, role, facility_uid, health_facility_name, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, datetime('now'), datetime('now'))
        `, [
            'facility_test_user',
            'facility@test.com',
            hashedPassword,
            'Facility User',
            facility.DHIS2FacilityUID,
            facility.HealthFacilityName
        ]);
        
        console.log('✅ Created facility user:', {
            id: result.lastID,
            username: 'facility_test_user',
            email: 'facility@test.com',
            password: 'facility123',
            role: 'Facility User',
            facility_uid: facility.DHIS2FacilityUID,
            facility_name: facility.HealthFacilityName
        });
        
        // Verify user was created
        const user = await database.get(`
            SELECT u.*, f.HealthFacilityName as facility_name, f.District, f.Region
            FROM users u
            LEFT JOIN spars_facilities f ON u.facility_uid = f.DHIS2FacilityUID
            WHERE u.username = ?
        `, ['facility_test_user']);
        
        console.log('📋 User verification:', user);
        
    } catch (error) {
        console.error('❌ Error creating facility user:', error);
    }
}

createFacilityUser();
