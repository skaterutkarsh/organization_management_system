Organization Management Backend (STEPS TO RUN )

This backend implements multitenant organization logic with:
1 Dynamic collection creation  
2 Update (rename collection and sync data )
3 Master database for organization metadata  
4 Admin login and JWT  
5 Bcrypt hashed passwords  

STEPS
1 Install & Run
2 Install dependencies
3 npm install
4 Start MongoDB
Ensure MongoDB is running locally or update the `.env` file.
5 Run the server
6 npm run dev


Server will run at:
http://localhost:5000


Architecture Summary and brief notes

1. Multi-Tenant Architecture

Each organization has its own dynamically generated collection.
This improves:
Data isolation
Security
Scalability
Easier data management

2. Dynamic Collection Creation
Collection names are sanitized and generated using:
org_<cleaned_organization_name>
This prevents invalid characters and ensures consistency.

3. Update = Rename + Sync
When renaming an organization:
A new collection is created for the new name
All data from the old collection is migrated
Old collection is cleaned

This ensures:
New org identity is reflected
No stale or duplicate data exists
A clean transition that meets assignment requirements

4. Service Layer Architecture
We separate the code into:

Controllers (handle input/output)
Services (handle logic)
Models (handle DB)

5. Security Using JWT + bcrypt

We use:
bcrypt for hashing passwords
JWT for secure authentication on update/delete operations
This prevents:
Unauthorized access
Plaintext password vulnerabilities
Cross-organization manipulation

6. Organization Metadata in Master DB
Storing org details in a single master collection makes it easy to:
Manage tenants
Track admin credentials
Access collection names dynamically
