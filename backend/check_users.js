import db from './src/models/database.js'

async function checkUsers() {
  try {
    console.log('=== FACILITY USERS ===')
    const users = await db.all('SELECT username, role, health_facility_name, facility_uid FROM users WHERE role = "facility_user"')
    console.table(users)
    
  } catch (error) {
    console.error('Error:', error)
  }
}

checkUsers()
