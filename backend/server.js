require("dotenv").config();
const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Route: Consultation Form
app.post("/send-consultation", async (req, res) => {
  try {
    console.log("MudraKey Data:", req.body);

    const { name, email, phone, age, message} = req.body;

    if (!name || !email || !phone || !age || !message) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.COMPANY_EMAIL,
        pass: process.env.EMAIL_PASSWORD,
      },
    });

    await transporter.sendMail({
      from: process.env.COMPANY_EMAIL,
      to: process.env.COMPANY_EMAIL,
      subject: "New Consultation Request - MudraKey",
      html: `
        <h2>New Consultation Booking</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Age:</strong> ${age}</p>
        <p><strong>Message:</strong> ${message}</p>        
      `,
    });

    res.status(200).json({ message: "Email sent successfully" });

  } catch (error) {
    console.error("MudraKey Email Error:", error);
    res.status(500).json({ error: "Failed to send email" });
  }
});

// Start Server
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`MudraKey Server running on port ${PORT}`);
});
