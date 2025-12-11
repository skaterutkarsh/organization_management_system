Organization Management Backend (STEPS TO RUN )

This backend implements multitenant organization logic with:
- Dynamic collection creation  
- Update (rename collection and sync data )
- Master database for organization metadata  
- Admin login + JWT  
- Bcrypt hashed passwords  

STEPS
Install & Run

Install dependencies

npm install


Start MongoDB
Ensure MongoDB is running locally or update the `.env` file.

Run the server

npm run dev


Server will run at:
http://localhost:5000



Architecture Summary

Master DB Collection (`Organization`)
Stores:
- organization_name
- collection_name
- admin email
- admin password hash

Dynamic Collections
Each org has its own MongoDB collection:

org_<sanitized_name>


Update Organization = RENAME + SYNC + UPDATE ADMIN

Required steps:
1. Validate new organization name does not exist  
2. Create new collection with new name  
3. Copy all documents from old collection to new collection  
4. Delete old collection  
5. Update master DB (name, collection, admin email & password)  

API Endpoints

POST /org/create
{
  "organization_name": "Acme",
  "email": "admin@mail.com",
  "password": "123456"
}
GET /org/get?organization_name=Acme

PUT /org/update (JWT required)
{
  "organization_name": "NewAcme",
  "email": "new@mail.com",
  "password": "newpass"
}


DELETE /org/delete (JWT required)
{
  "organization_name": "Acme"
}


POST /admin/login
{
  "email": "admin@mail.com",
  "password": "123456"
}
