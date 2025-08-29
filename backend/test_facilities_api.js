import axios from 'axios'

async function testFacilitiesAPI() {
  try {
    // First, login to get a token
    const loginResponse = await axios.post('http://localhost:3002/api/auth/login', {
      username: 'admin',
      password: 'Admin123!'
    })
    
    console.log('✅ Login successful')
    const token = loginResponse.data.token
    
    // Test facilities endpoint
    const facilitiesResponse = await axios.get('http://localhost:3002/api/users/facilities', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    
    console.log('✅ Facilities API working')
    console.log(`📊 Found ${facilitiesResponse.data.facilities.length} facilities`)
    
    // Show a few sample facilities
    const samples = facilitiesResponse.data.facilities.slice(0, 3)
    console.log('\n=== Sample Facilities ===')
    samples.forEach(facility => {
      console.log(`🏥 ${facility.HealthFacilityName}`)
      console.log(`   📍 ${facility.District}, ${facility.Region}`)
      console.log(`   🏷️  ${facility.LevelOfCare} • ${facility.Ownership}`)
      console.log(`   🆔 ${facility.DHIS2FacilityUID}`)
      console.log('')
    })
    
  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message)
  }
}

testFacilitiesAPI()
