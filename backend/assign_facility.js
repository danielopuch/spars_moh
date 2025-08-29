import db from './src/models/database.js'

async function assignFacilityToUser() {
  try {
    console.log('🔧 Assigning Facility UID to existing facility users...\n')
    
    // Get a sample facility from the database
    const facility = await db.get(`
      SELECT DHIS2FacilityUID, HealthFacilityName, District 
      FROM spars_facilities 
      WHERE HealthFacilityName IS NOT NULL 
      LIMIT 1
    `)
    
    if (!facility) {
      console.log('❌ No facilities found in database')
      return
    }
    
    console.log('📋 Selected facility:')
    console.log(`🏥 Name: ${facility.HealthFacilityName}`)
    console.log(`📍 District: ${facility.District}`)
    console.log(`🆔 UID: ${facility.DHIS2FacilityUID}`)
    
    // Update facility_user1 to have this facility
    const result = await db.run(`
      UPDATE users 
      SET facility_uid = ?, health_facility_name = ?
      WHERE username = 'facility_user1' AND role = 'facility_user'
    `, [facility.DHIS2FacilityUID, facility.HealthFacilityName])
    
    if (result.changes > 0) {
      console.log('\n✅ Successfully assigned facility to facility_user1')
      
      // Verify the update
      const updatedUser = await db.get(`
        SELECT username, role, health_facility_name, facility_uid 
        FROM users 
        WHERE username = 'facility_user1'
      `)
      
      console.log('\n📊 Updated User:')
      console.table([updatedUser])
      
    } else {
      console.log('\n⚠️  No user updated - facility_user1 might not exist')
      
      // Check what users exist
      const users = await db.all(`
        SELECT username, role, health_facility_name, facility_uid 
        FROM users 
        WHERE role = 'facility_user'
      `)
      console.log('\n📋 Existing facility users:')
      console.table(users)
    }
    
  } catch (error) {
    console.error('❌ Error:', error)
  }
}

assignFacilityToUser()
