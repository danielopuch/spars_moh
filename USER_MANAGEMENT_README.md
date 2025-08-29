# SPARS User Management System

## 📋 Overview

The SPARS User Management System provides secure authentication and facility-specific access control for the SPARS data collection application. Each user is associated with a specific health facility and can only access their facility's dashboard and data collection tools.

## 🏗️ Database Schema

### Users Table Structure

```sql
CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone_number TEXT,
    password_hash TEXT NOT NULL,
    health_facility_name TEXT NOT NULL,
    role TEXT DEFAULT 'facility_user',
    is_active INTEGER DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### User Sessions Table

```sql
CREATE TABLE user_sessions (
    session_id TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL,
    login_time DATETIME DEFAULT CURRENT_TIMESTAMP,
    logout_time DATETIME,
    ip_address TEXT,
    user_agent TEXT,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

## 👥 User Roles

### 1. Admin User

- **Role:** `admin`
- **Access:** System-wide access to all facilities and administrative functions
- **Example:** System administrator managing the SPARS application

### 2. Facility User

- **Role:** `facility_user`
- **Access:** Limited to their assigned health facility only
- **Example:** Health facility staff collecting SPARS data for their facility

## 🔐 Authentication Features

### Password Security

- **Hashing:** bcrypt with 10 salt rounds
- **Storage:** Secure password hashes (never plain text)
- **Validation:** Strong password requirements

### Session Management

- **Session IDs:** Unique, time-based session identifiers
- **Login Tracking:** IP address and user agent logging
- **Logout:** Proper session termination

## 🔗 Facility Relationship

### One-to-One Relationship

- Each user is assigned to exactly one health facility
- Facility assignment is based on `HealthFacilityName` from `spars_facilities` table
- Users can only access data for their assigned facility

### Facility Data Access

When a user logs in, they get access to:

- **Facility Information:** Name, district, region, level of care, ownership
- **Accreditations:** ARV, TB, PMTCT, Laboratory, GPP status
- **Implementation Status:** SPARS, PFM, ART implementation details
- **Contact Information:** In-charge personnel and administrators
- **Location Data:** GPS coordinates for mapping

## 📊 Sample Users Created

| Username | Role | Facility | District | Password |
|----------|------|----------|----------|----------|
| `admin` | admin | Mirambi HC III | Bukomansimbi | `Admin123!` |
| `facility_user1` | facility_user | Nakatovu HC II | Kayunga | `Facility123!` |
| `facility_user2` | facility_user | Nkokonjeru HC III | Kayunga | `Facility123!` |
| `facility_user3` | facility_user | Bulawula HC II | Kayunga | `Facility123!` |
| `facility_user4` | facility_user | Kayunga Hospital Regional Referral Hospital | Kayunga | `Facility123!` |

## 🚀 Usage Examples

### User Authentication

```javascript
const UserAuth = require('./user_auth');
const auth = new UserAuth();

// Login user
const result = await auth.authenticate('facility_user1', 'Facility123!');
if (result.success) {
    console.log('Login successful!');
    console.log('User facility:', result.user.facility.HealthFacilityName);

    // Create session
    const sessionId = await auth.createSession(result.user.id);

    // Get facility dashboard
    const dashboard = await auth.getFacilityDashboard(result.user.id);
    console.log('Facility level:', dashboard.dashboard.levelOfCare);
    console.log('Accreditations:', dashboard.dashboard.accreditations);
}
```

### Facility-Specific Data Access

```javascript
// Get user's facility data
const dashboard = await auth.getFacilityDashboard(userId);

// Access facility information
console.log(dashboard.facility.HealthFacilityName);
console.log(dashboard.facility.District);
console.log(dashboard.facility.LevelOfCare);

// Check accreditations
if (dashboard.dashboard.accreditations.arv === 'Yes') {
    console.log('Facility is ARV accredited');
}

// Access contact information
console.log('In-charge:', dashboard.dashboard.contact.inCharge);
console.log('Phone:', dashboard.dashboard.contact.inChargePhone);
```

### Session Management

```javascript
### Session Management

```javascript
// Validate active session
const user = await auth.validateSession(sessionId);
if (user) {
    console.log('Session is valid for user:', user.username);
} else {
    console.log('Session expired or invalid');
}

// Logout user
await auth.logout(sessionId);
```

## 🔒 Security Features

### 1. Password Hashing

- Industry-standard bcrypt hashing
- Salt rounds: 10 (configurable)
- No plain text password storage

### 2. Session Security

- Unique session IDs with timestamp
- Automatic session expiration
- IP address and user agent tracking

### 3. Access Control

- Role-based permissions
- Facility-specific data isolation
- User activity logging

## 📱 Application Integration

### Login Flow

1. **User Login:** Username and password authentication
2. **Facility Lookup:** Retrieve user's assigned facility data
3. **Session Creation:** Generate secure session ID
4. **Dashboard Access:** Display facility-specific information
5. **Data Collection:** Allow SPARS data entry for assigned facility

### Dashboard Features

- **Facility Overview:** Basic facility information and location
- **Accreditation Status:** Current certification levels
- **Implementation Tracking:** SPARS, PFM, ART status
- **Contact Directory:** Key personnel information
- **Data Collection Forms:** SPARS assessment tools

## 🛠️ API Endpoints (Suggested)

### Authentication Endpoints

```
POST /api/auth/login
POST /api/auth/logout
GET  /api/auth/validate-session
```

### User Management Endpoints

```
GET  /api/user/profile
GET  /api/user/facility-dashboard
POST /api/user/change-password
```

### Facility Data Endpoints

```
GET  /api/facility/:facilityId/info
GET  /api/facility/:facilityId/accreditations
POST /api/facility/:facilityId/spars-data
```

## 🔧 Configuration

### Environment Variables

```bash
# Database
DB_PATH=./spars.db

# Security
BCRYPT_SALT_ROUNDS=10
SESSION_TIMEOUT=24h

# Application
NODE_ENV=production
PORT=3000
```

### Database Configuration

- **SQLite:** File-based database for portability
- **Foreign Keys:** Enabled for referential integrity
- **Indexes:** Automatic indexing on primary keys
- **Transactions:** ACID compliance for data integrity
```

## 🔒 Security Features

### 1. Password Hashing
- Industry-standard bcrypt hashing
- Salt rounds: 10 (configurable)
- No plain text password storage

### 2. Session Security
- Unique session IDs with timestamp
- Automatic session expiration
- IP address and user agent tracking

### 3. Access Control
- Role-based permissions
- Facility-specific data isolation
- User activity logging

## 📱 Application Integration

### Login Flow
1. **User Login:** Username and password authentication
2. **Facility Lookup:** Retrieve user's assigned facility data
3. **Session Creation:** Generate secure session ID
4. **Dashboard Access:** Display facility-specific information
5. **Data Collection:** Allow SPARS data entry for assigned facility

### Dashboard Features
- **Facility Overview:** Basic facility information and location
- **Accreditation Status:** Current certification levels
- **Implementation Tracking:** SPARS, PFM, ART status
- **Contact Directory:** Key personnel information
- **Data Collection Forms:** SPARS assessment tools

## 🛠️ API Endpoints (Suggested)

### Authentication Endpoints
```
POST /api/auth/login
POST /api/auth/logout
GET  /api/auth/validate-session
```

### User Management Endpoints
```
GET  /api/user/profile
GET  /api/user/facility-dashboard
POST /api/user/change-password
```

### Facility Data Endpoints
```
GET  /api/facility/:facilityId/info
GET  /api/facility/:facilityId/accreditations
POST /api/facility/:facilityId/spars-data
```

## 📋 Data Collection Workflow

1. **User Login:** Authenticate with username/password
2. **Facility Verification:** Confirm user's facility assignment
3. **Dashboard Display:** Show facility-specific information
4. **Data Entry:** Access SPARS data collection forms
5. **Validation:** Ensure data integrity and completeness
6. **Submission:** Save data to facility-specific records
7. **Reporting:** Generate facility-specific reports

## 🔧 Configuration

### Environment Variables
```bash
# Database
DB_PATH=./spars.db

# Security
BCRYPT_SALT_ROUNDS=10
SESSION_TIMEOUT=24h

# Application
NODE_ENV=production
PORT=3000
```

### Database Configuration
- **SQLite:** File-based database for portability
- **Foreign Keys:** Enabled for referential integrity
- **Indexes:** Automatic indexing on primary keys
- **Transactions:** ACID compliance for data integrity

## 📊 Monitoring and Logging

### User Activity Tracking
- Login/logout events
- Session creation/validation
- Facility data access
- Data collection activities

### Security Monitoring
- Failed login attempts
- Session anomalies
- Unauthorized access attempts
- Password change events

## 🚨 Error Handling

### Common Error Scenarios
- **Invalid Credentials:** Wrong username/password
- **Inactive User:** User account disabled
- **Session Expired:** Session timeout
- **Facility Not Found:** Invalid facility assignment
- **Database Errors:** Connection or query failures

### Error Responses
```json
{
  "success": false,
  "message": "Invalid username or password",
  "code": "AUTH_INVALID_CREDENTIALS"
}
```

## 📚 File Structure

```
spars_moh/
├── spars.db                    # SQLite database
├── user_auth.js               # Authentication module
├── create_users_table.js      # User table creation script
├── verify_db.js              # Database verification
├── query_examples.js         # Query examples
└── SPARS_DATABASE_README.md  # Database documentation
```

## 🎯 Next Steps

1. **Frontend Integration:** Create login UI and dashboard
2. **API Development:** Build REST endpoints for user management
3. **Data Collection Forms:** Develop SPARS assessment interface
4. **Reporting System:** Create facility-specific reports
5. **Mobile Support:** Add mobile-responsive design
6. **Audit Logging:** Implement comprehensive activity tracking

---

*This user management system ensures secure, facility-specific access to SPARS data collection tools.*
