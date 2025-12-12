# MongoDB Setup Instructions

## Option 1: Install MongoDB Locally (Windows)

1. Download MongoDB Community Server:
   - Visit https://www.mongodb.com/try/download/community
   - Select Windows as your operating system
   - Download the MSI installer

2. Install MongoDB:
   - Run the downloaded MSI file
   - Follow the installation wizard with default settings
   - Make sure to select "Install MongoDB as a Service" during installation

3. Start MongoDB Service:
   - Open Services (services.msc)
   - Find "MongoDB Server" service
   - Right-click and select "Start" if it's not already running

4. Test the connection:
   - Open a new terminal/command prompt
   - Run: `mongo` or `mongosh`
   - If you see a MongoDB shell, the installation was successful

## Option 2: Use MongoDB Atlas (Cloud Database)

1. Create a MongoDB Atlas Account:
   - Visit https://www.mongodb.com/cloud/atlas/register
   - Sign up for a free account

2. Create a Cluster:
   - After logging in, click "Build a Cluster"
   - Select the free tier (M0 Sandbox)
   - Choose AWS as the cloud provider and a region near you
   - Click "Create Cluster" (this may take a few minutes)

3. Configure Database Access:
   - In the left sidebar, click "Database Access" under Security
   - Click "Add New Database User"
   - Enter a username and password (remember these)
   - Select "Read and write to any database"
   - Click "Add User"

4. Configure Network Access:
   - In the left sidebar, click "Network Access" under Security
   - Click "Add IP Address"
   - For development, you can click "Allow Access from Anywhere" (0.0.0.0/0)
   - Click "Confirm"

5. Get Your Connection String:
   - Click "Clusters" in the left sidebar
   - Click "Connect" on your cluster
   - Select "Connect your application"
   - Copy the connection string

6. Update Your .env File:
   - Open the .env file in your project
   - Uncomment the MongoDB Atlas line
   - Replace `<username>` and `<password>` with your database user credentials
   - Replace `cluster0.example.mongodb.net` with your actual cluster information

Example connection string:
```
MONGODB_URI=mongodb+srv://yourusername:yourpassword@cluster0.abcd123.mongodb.net/foodordering
```

## Testing the Connection

After setting up either option, you can test your connection by:

1. Starting the server:
   ```
   npm start
   ```

2. Checking for the "Connected to MongoDB" message in the console

If you continue to have connection issues, please verify that:
- MongoDB service is running (for local installation)
- Your connection string is correct (for Atlas)
- Your firewall isn't blocking the connection
- Your credentials are correct