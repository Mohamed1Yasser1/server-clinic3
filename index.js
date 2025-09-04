import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import nodemailer from "nodemailer";
import 'dotenv/config';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());



// POST endpoint الرئيسي
app.post("/send", async (req, res) => {
  const { name, email, phone, branch, specialty, date, message } = req.body;

  try {
    const transporter = nodemailer.createTransport({
      service: "Gmail", 
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_TO,
      subject: "New Reservation",
      text: `
        Name: ${name}
        Email: ${email}
        Phone: ${phone}
        Branch: ${branch}
        Specialty: ${specialty}
        Date: ${date}
        Message: ${message}
      `
    });

    res.json({ success: true });
  } catch (error) {
    console.log(error);
    res.json({ success: false });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
