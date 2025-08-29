# SPARS - Uganda Ministry of Health

SPARS (Supervision Performance Assessment & Recognition Strategy) is a data collection system designed for the Uganda Ministry of Health to manage medicines management supervision and quality assessment activities.

## Features

- 🔐 Secure user authentication with bcrypt (production) or plain text (development)
- 🏥 Health facility management with 4,387+ facilities
- 📊 Facility-specific dashboards and data access
- 🔒 Role-based access control (Admin, Facility User)
- 📡 SQLite database with foreign key relationships
- 📱 Session management and user tracking

## Tech Stack

### Core System
- Node.js with SQLite database
- bcrypt for secure password hashing (production mode)
- csv-parser for facility data import
- Environment-based configuration (.env)

### Database
- SQLite with 4,387 health facilities
- User management with role-based access
- Session tracking and audit logs
- Foreign key constraints and data integrity

## Project Structure

```
spars_moh/
├── spars.db                    # SQLite database
├── spars_facility_list_cleaned.csv  # Facility data
├── user_auth.js               # Authentication module
├── create_users_table.js      # User management
├── import_csv.js              # Data import script
├── .env                       # Environment configuration
├── .env.production           # Production settings
├── switch_env.js             # Environment switcher
├── login_help.js             # Login testing utility
└── README.md                 # Project documentation
```

## Environment Configuration

The system supports two modes:

### Development Mode (ENABLE_BCRYPT=false)
- ✅ Plain text passwords for easy testing
- ⚠️  WARNING: Not secure for production
- 🔧 Quick development and testing
- 📝 Automatic warnings in console

### Production Mode (ENABLE_BCRYPT=true)
- 🔐 Secure bcrypt password hashing
- 🔒 Industry-standard security
- 🛡️  Production-ready authentication
- 📊 12 salt rounds for maximum security

## Getting Started

### Prerequisites
- Node.js 18+
- npm

### Installation

1. Clone the repository and install dependencies:

   ```bash
   npm install
   ```

2. The system comes with pre-configured development settings:

   ```bash
   # Check current environment
   node switch_env.js
   ```

3. Import facility data (if not already done):

   ```bash
   node import_csv.js
   ```

4. Create users for testing:

   ```bash
   node create_users_table.js
   ```

## User Management

### Default Users Created
- **Admin**: `admin` / `Admin123!`
- **Facility Users**: `facility_user1-4` / `Facility123!`
- **Anthony**: `anthony` / `anthony`

### Creating Additional Users

```bash
# Create specific user
node create_anthony_user.js

# Or modify create_users_table.js for custom users
```

## Authentication Testing

Test the authentication system:

```bash
# Run authentication demo
node user_auth.js

# Test specific login
node login_help.js
```

## Switching Environments

### Switch to Development Mode

```bash
node switch_env.js dev
# Recreates users with plain text passwords
node create_users_table.js
```

### Switch to Production Mode

```bash
node switch_env.js prod
# Recreates users with bcrypt hashing
node create_users_table.js
```

## Database Schema

### Facilities Table (spars_facilities)

- 4,387 health facilities across Uganda
- Geographic coordinates and contact information
- Accreditation status and implementation details

### Users Table (users)

- Role-based access control
- Facility-specific assignments
- Session management

### Sessions Table (user_sessions)

- Login/logout tracking
- IP address and user agent logging
- Automatic cleanup of old sessions

## Security Features

### Production Mode

- bcrypt password hashing (12 salt rounds)
- Session-based authentication
- Foreign key constraints
- Input validation and sanitization

### Development Mode

- Plain text passwords (with warnings)
- Same session management
- Full database functionality
- Easy testing and debugging

## API Usage

```javascript
const UserAuth = require('./user_auth');

// Authenticate user
const auth = new UserAuth();
const result = await auth.authenticate('admin', 'Admin123!');

// Get facility dashboard
const dashboard = await auth.getFacilityDashboard(userId);

// Manage sessions
const sessionId = await auth.createSession(userId);
await auth.logout(sessionId);
```

## Deployment

For production deployment:

1. Switch to production mode: `node switch_env.js prod`
2. Recreate users: `node create_users_table.js`
3. Set `NODE_ENV=production` in your deployment environment
4. Ensure `ENABLE_BCRYPT=true` for security

## License

Copyright © 2025 Uganda Ministry of Health. All rights reserved.
