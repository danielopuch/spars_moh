import db from './src/models/database.js'

async function checkSchema() {
  try {
    console.log('=== USERS TABLE SCHEMA ===')
    const usersSchema = await db.get("SELECT sql FROM sqlite_master WHERE type='table' AND name='users'")
    console.log(usersSchema.sql)
    
    console.log('\n=== SPARS_FACILITIES TABLE SCHEMA ===')
    const facilitiesSchema = await db.get("SELECT sql FROM sqlite_master WHERE type='table' AND name='spars_facilities'")
    console.log(facilitiesSchema.sql)
    
    console.log('\n=== SAMPLE FACILITIES DATA ===')
    const sampleFacilities = await db.all(`
      SELECT DHIS2FacilityUID, HealthFacilityName, District, Region, LevelOfCare 
      FROM spars_facilities 
      WHERE HealthFacilityActive = 'Active' 
      LIMIT 5
    `)
    console.table(sampleFacilities)
    
    console.log('\n=== CURRENT USERS DATA ===')
    const currentUsers = await db.all(`
      SELECT id, username, email, role, health_facility_name, is_active 
      FROM users 
      WHERE is_active = 1
    `)
    console.table(currentUsers)
    
  } catch (error) {
    console.error('Error:', error)
  }
}

checkSchema()
