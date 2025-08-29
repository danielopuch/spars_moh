import db from './src/models/database.js'

async function checkFacilities() {
  try {
    const count = await db.get('SELECT COUNT(*) as count FROM spars_facilities')
    console.log('Total facilities:', count.count)
    
    const active = await db.get('SELECT COUNT(*) as count FROM spars_facilities WHERE HealthFacilityActive = "Active"')
    console.log('Active facilities:', active.count)
    
    const distinctValues = await db.all('SELECT DISTINCT HealthFacilityActive FROM spars_facilities')
    console.log('Distinct HealthFacilityActive values:', distinctValues)
    
    const sample = await db.all('SELECT DHIS2FacilityUID, HealthFacilityName, HealthFacilityActive FROM spars_facilities LIMIT 5')
    console.table(sample)
    
  } catch (error) {
    console.error('Error:', error)
  }
}

checkFacilities()
