const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { SNSClient, SubscribeCommand, PublishCommand } = require('@aws-sdk/client-sns');

const app = express();
app.use(cors());
app.use(express.json());

// 1. Initialize SNS
const snsClient = new SNSClient({
    region: process.env.AWS_REGION,
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    },
});

// 2. The API Endpoint
app.post('/api/place-order', async (req, res) => {
    const { email } = req.body;
    const topicArn = process.env.SNS_TOPIC_ARN;

    if (!email) return res.status(400).send("Email required");
    if (!topicArn) return res.status(500).send("SNS_TOPIC_ARN is missing in .env");

    try {
        console.log(`Processing order for: ${email}`);

        // STEP A: Subscribe the email
        // This sends the "AWS Notification - Confirmation" email
        await snsClient.send(new SubscribeCommand({
            Protocol: 'email',
            TopicArn: topicArn,
            Endpoint: email,
            ReturnSubscriptionArn: true
        }));

        // STEP B: Send the message
        // This sends the actual "Order Arriving" email
        const message = `Hello! Your order has been placed successfully. It is arriving today.`;
        
        await snsClient.send(new PublishCommand({
            TopicArn: topicArn,
            Message: message,
            Subject: "Order Update: Arriving Today"
        }));

        console.log("Success! Notification sent.");
        res.status(200).json({ success: true, message: "Order placed! Check your email." });

    } catch (error) {
        console.error("Error:", error.message);
        res.status(500).json({ message: "Error", error: error.message });
    }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));