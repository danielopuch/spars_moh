import db from './src/models/database.js'

async function addFacilityUIDColumn() {
  try {
    // Check if facility_uid column already exists
    const tableInfo = await db.all("PRAGMA table_info(users)")
    const hasColumn = tableInfo.some(col => col.name === 'facility_uid')
    
    if (!hasColumn) {
      console.log('Adding facility_uid column to users table...')
      await db.run('ALTER TABLE users ADD COLUMN facility_uid TEXT')
      console.log('✅ Column added successfully')
    } else {
      console.log('✅ facility_uid column already exists')
    }

    // Show updated table structure
    const updatedInfo = await db.all("PRAGMA table_info(users)")
    console.log('\n=== Updated Users Table Structure ===')
    console.table(updatedInfo)
    
  } catch (error) {
    console.error('Error:', error)
  }
}

addFacilityUIDColumn()
