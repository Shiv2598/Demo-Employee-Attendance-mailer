const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const app = express();

// Middleware configuration
app.use(express.json());
app.use(cors()); 

// =========================================================================
// CONFIGURATION AREA: REPLACE THE TEXT INSIDE THE QUOTES WITH YOUR DETAILS
// =========================================================================
const MY_GMAIL = 'shivashirbadparida@gmail.com';       // <-- Put your real Gmail here
const MY_APP_PASSWORD = 'uule pcyh mgej cdxu';          // <-- Put your 16-character App Password here
const TARGET_RECIPIENT = 'shivashirbad2806@gmail.com';     // <-- Put the REAL email address where you want to receive the alerts

// Setup the authenticated connection to Gmail
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: MY_GMAIL,         
        pass: MY_APP_PASSWORD     
    }
});

// Route handler for the frontend form submission
app.post('/register', (req, res) => {
    // This perfectly extracts parameters coming from your index.html fetch request
    const { name, email, mobile, markedAttendance } = req.body;

    // Create a beautifully spaced clean text layout for the email body
    let emailText = `Shiv Ashirbad Team Notification\n`;
    emailText += `=================================\n\n`;
    emailText += `A new employee has completed the check-in protocol:\n\n`;
    emailText += `Name: ${name}\n`;
    emailText += `Email Address: ${email}\n`;
    emailText += `Mobile Number: ${mobile}\n`;
    emailText += `Attendance Marked: ${markedAttendance ? 'PRESENT (Checked)' : 'ABSENT (Unchecked)'}\n\n`;
    emailText += `=================================\n`;
    emailText += `Automated system log generated successfully.`;

    const mailOptions = {
        // The display name can be altered, but the email in brackets MUST be your authenticated Gmail account variable
        from: `"Shiv Ashirbad Team" <${MY_GMAIL}>`, 
        
        // This is the clean, verified target destination email variable
        to: TARGET_RECIPIENT, 
        
        subject: `[Security Check-In] ${name}`,
        text: emailText
    };

    // Send operation execution
    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.error("\n[!] ERROR SENDING EMAIL TO GMAIL:");
            console.error(error); // This prints the exact error in your terminal
            return res.status(500).send("Server failed to dispatch email package.");
        }
        console.log("\n[✓] Transmission Successful! Packet ID:", info.messageId);
        res.status(200).send("Success");
    });
});

// Start the server on Port 3000
app.listen(3000, () => {
    console.log('==================================================');
    console.log('Shiv Ashirbad Backend Core Live on Port 3000');
    console.log('==================================================');
});