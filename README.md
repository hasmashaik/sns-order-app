AWS SNS Order Notification App
A simple MERN stack application that sends "Arriving Today" notifications to users using AWS SNS.

Prerequisites
Node.js installed on your machine.
AWS Account (Free Tier).
Verified Email in AWS SES (Stockholm region eu-north-1).
AWS Access Key and Secret Access Key (User must have AmazonSNSFullAccess permission).
Project Structure
sns-order-app/├── server/                 # Node.js Backend│   ├── .env                # AWS Keys (Do not commit)│   ├── index.js│   └── package.json└── client/                 # React Frontend    ├── public/    ├── src/    └── package.json
Installation & Setup
1. Clone the Repository
bash

git clone <your-repo-url>
cd sns-order-app
2. Install Server Dependencies
Navigate to the server folder and install packages:

bash

cd server
npm install
3. Configure Environment Variables (.env)
Create a file named .env inside the server folder and add your AWS credentials:

env

PORT=5000
AWS_ACCESS_KEY_ID=your_actual_access_key_here
AWS_SECRET_ACCESS_KEY=your_actual_secret_key_here
AWS_REGION=eu-north-1
SNS_TOPIC_ARN=arn:hear
Note: You must create an SNS Topic named sample (or whatever you named it) in AWS and paste the ARN here.

4. Install Client Dependencies
Go back to the root and install client packages:

bash

cd ../client
npm install
How to Run
You need to run both the backend and the frontend simultaneously.

Start the Backend
Open a terminal in the server folder:

bash

cd server
node index.js
Server runs on http://localhost:5000.

Start the Frontend
Open a new terminal in the client folder:

bash

cd client
npm start
Frontend runs on http://localhost:3000.

Important: AWS Setup Notes
SES Verification: You cannot send emails to unverified addresses in the Free Tier. Verify your email in AWS SES (Region: Stockholm).
SNS Permissions: Ensure your IAM User (e.g., samplesns) has AmazonSNSFullAccess policy attached.
Subscription Confirmation: The first time you click "Place Order", check your inbox for an email from AWS titled "Subscription Confirmation". You must click the link to receive future notifications.
Technology Stack
Frontend: React, Axios.
Backend: Node.js, Express.
Cloud Service: AWS SNS (Simple Notification Service).


**Remember:** Since `.env` is ignored, when you (or someone else) clone this later, you must 