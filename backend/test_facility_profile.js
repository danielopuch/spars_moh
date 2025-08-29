import axios from 'axios'

async function testFacilityUserProfile() {
  try {
    console.log('🧪 Testing Facility User Profile with Facility Data...\n')
    
    // Login as a facility user - try different users
    console.log('1. Trying to login with different users...')
    
    let loginResponse, token
    
    // Try anthony first
    try {
      loginResponse = await axios.post('http://localhost:3002/api/auth/login', {
        username: 'anthony',
        password: 'anthony'
      })
      token = loginResponse.data.token
      console.log('✅ Login successful with anthony')
    } catch (error) {
      console.log('❌ Anthony login failed, trying admin...')
      
      // Try admin as fallback
      loginResponse = await axios.post('http://localhost:3002/api/auth/login', {
        username: 'admin',
        password: 'Admin123!'
      })
      token = loginResponse.data.token
      console.log('✅ Login successful with admin')
    }
    
    // Get user profile with facility data
    console.log('\n2. Fetching user profile with facility data...')
    const profileResponse = await axios.get('http://localhost:3002/api/users/profile', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    
    const { user, facility } = profileResponse.data
    
    console.log('✅ Profile retrieved successfully')
    console.log('\n=== USER INFORMATION ===')
    console.log(`👤 Username: ${user.username}`)
    console.log(`📧 Email: ${user.email}`)
    console.log(`🏥 Role: ${user.role}`)
    console.log(`🏢 Assigned Facility Name: ${user.health_facility_name || 'None'}`)
    console.log(`🆔 Facility UID: ${user.facility_uid || 'None'}`)
    
    if (facility) {
      console.log('\n=== FACILITY INFORMATION (Pre-fill Data) ===')
      console.log(`🏥 Facility Name: ${facility.HealthFacilityName}`)
      console.log(`🌍 Region: ${facility.Region}`)
      console.log(`📍 District: ${facility.District}`)
      console.log(`📍 Health Sub District: ${facility.HealthSubDistrict || 'N/A'}`)
      console.log(`🏷️  Level of Care: ${facility.LevelOfCare}`)
      console.log(`🏢 Ownership: ${facility.Ownership}`)
      console.log(`👨‍⚕️ In-charge: ${facility.InChargeName || 'N/A'}`)
      console.log(`📞 In-charge Phone: ${facility.InChargeContactNo || 'N/A'}`)
      console.log(`🏗️  Responsible MMS: ${facility.ResponsibleMMS || 'N/A'}`)
      
      console.log('\n=== ACCREDITATIONS ===')
      console.log(`💊 ARV: ${facility.AccreditedForARV || 'N/A'}`)
      console.log(`🫁 TB: ${facility.AccreditedForTB || 'N/A'}`)
      console.log(`🤱 PMTCT/EMTCT: ${facility.AccreditedForPMTCTEMTCT || 'N/A'}`)
      console.log(`🔬 Laboratory: ${facility.AccreditedForLaboratory || 'N/A'}`)
      console.log(`💉 GPP: ${facility.AccreditedForGPP || 'N/A'}`)
      
      console.log('\n✅ SPARS form will be pre-populated with this facility data!')
    } else {
      console.log('\n⚠️  No facility data found - user may not have facility assigned')
    }
    
  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message)
  }
}

testFacilityUserProfile()
