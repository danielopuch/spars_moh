import pool from '../src/models/database.js'
import User from '../src/models/User.js'

const seedData = async () => {
  try {
    console.log('🌱 Starting database seeding...')

    // Create admin user
    const adminUser = await User.create({
      username: 'admin',
      password: 'AdminPass123!',
      email: 'admin@moh.gov.ug',
      fullName: 'System Administrator',
      role: 'admin'
    })
    console.log('👤 Created admin user')

    // Create manager user
    const managerUser = await User.create({
      username: 'manager',
      password: 'ManagerPass123!',
      email: 'manager@moh.gov.ug',
      fullName: 'Health Manager',
      role: 'manager'
    })
    console.log('👤 Created manager user')

    // Create analyst user
    const analystUser = await User.create({
      username: 'analyst',
      password: 'AnalystPass123!',
      email: 'analyst@moh.gov.ug',
      fullName: 'Health Analyst',
      role: 'analyst'
    })
    console.log('👤 Created analyst user')

    // Create regular user
    const regularUser = await User.create({
      username: 'user',
      password: 'UserPass123!',
      email: 'user@moh.gov.ug',
      fullName: 'Health Officer',
      role: 'user'
    })
    console.log('👤 Created regular user')

    // Seed health facilities
    await pool.query(`
      INSERT INTO facilities (name, facility_type, location, capacity, contact_info, status) VALUES
      ('Mulago National Referral Hospital', 'National Hospital', 'Kampala', 1500, '{"phone": "+256-414-554000", "email": "info@mulago.go.ug"}', 'operational'),
      ('Gulu Regional Referral Hospital', 'Regional Hospital', 'Gulu', 300, '{"phone": "+256-471-432109", "email": "info@gulu.hospital.ug"}', 'operational'),
      ('Mbarara Regional Referral Hospital', 'Regional Hospital', 'Mbarara', 350, '{"phone": "+256-485-421004", "email": "info@mbarara.hospital.ug"}', 'operational'),
      ('Jinja Health Center IV', 'Health Center', 'Jinja', 100, '{"phone": "+256-434-122345", "email": "jinja.hc@moh.gov.ug"}', 'operational'),
      ('Kabale District Hospital', 'District Hospital', 'Kabale', 200, '{"phone": "+256-486-422001", "email": "kabale.hospital@moh.gov.ug"}', 'operational')
    `)
    console.log('🏥 Created sample facilities')

    // Seed response teams
    await pool.query(`
      INSERT INTO response_teams (name, description, team_leader, status, location, contact_info) VALUES
      ('Central Response Team', 'Primary response team for Kampala and surrounding areas', $1, 'available', 'Kampala', '{"phone": "+256-414-123456", "radio": "CRT-001"}'),
      ('Northern Response Team', 'Response team covering northern Uganda', $2, 'available', 'Gulu', '{"phone": "+256-471-123456", "radio": "NRT-001"}'),
      ('Western Response Team', 'Response team for western Uganda', $3, 'deployed', 'Mbarara', '{"phone": "+256-485-123456", "radio": "WRT-001"}'),
      ('Eastern Response Team', 'Response team covering eastern Uganda', $4, 'available', 'Jinja', '{"phone": "+256-434-123456", "radio": "ERT-001"}')
    `, [adminUser.id, managerUser.id, analystUser.id, regularUser.id])
    console.log('👥 Created sample response teams')

    // Seed sample health alerts
    await pool.query(`
      INSERT INTO health_alerts (title, description, alert_type, severity, status, location, affected_population, reported_by) VALUES
      ('Cholera Outbreak in Kampala', 'Multiple cases of cholera reported in Bwaise slum area', 'Disease Outbreak', 'high', 'active', 'Kampala - Bwaise', 1500, $1),
      ('Medical Supply Shortage', 'Critical shortage of antimalarial drugs in Gulu region', 'Supply Shortage', 'medium', 'investigating', 'Gulu District', 50000, $2),
      ('Equipment Malfunction', 'X-ray machine failure at Mbarara Hospital', 'Equipment Failure', 'low', 'resolved', 'Mbarara Regional Hospital', 0, $3),
      ('Staff Shortage Alert', 'Urgent need for additional nurses at Jinja Health Center', 'Staff Alert', 'medium', 'active', 'Jinja Health Center IV', 0, $4)
    `, [adminUser.id, managerUser.id, analystUser.id, regularUser.id])
    console.log('🚨 Created sample health alerts')

    console.log('✅ Database seeding completed successfully!')
    console.log('')
    console.log('📝 Sample Users Created:')
    console.log('   👑 Admin: username="admin", password="AdminPass123!"')
    console.log('   👔 Manager: username="manager", password="ManagerPass123!"')
    console.log('   📊 Analyst: username="analyst", password="AnalystPass123!"')
    console.log('   👤 User: username="user", password="UserPass123!"')
    console.log('')
    console.log('🎯 You can now login with any of these accounts')

  } catch (error) {
    if (error.code === '23505') {
      console.log('⚠️  Sample data already exists, skipping...')
      return
    }
    console.error('❌ Seeding failed:', error)
    throw error
  }
}

// Run seeding
const runSeeding = async () => {
  try {
    await seedData()
    console.log('🎉 Seeding completed!')
    process.exit(0)
  } catch (error) {
    console.error('💥 Seeding failed:', error)
    process.exit(1)
  }
}

// Only run if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  runSeeding()
}

export default seedData
