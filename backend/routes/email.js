const express = require('express');
const nodemailer = require('nodemailer');
const router = express.Router();

const userMessage = `
  <h3>We have received your request.</h3>
  <p>One of our team representatives will contact you shortly.</p>
  <p>Alternatively, you can also reach us at <a href="mailto:sales@agsuitetech.com">sales@agsuitetech.com</a></p>
`;

router.post('/send-email-crm', async (req, res) => {
  const {
    Name,
    CompanyName,
    Email,
    Phone,
    Role,
    AnnualRevenue,
    HeardAboutUs,
    HowCanWeHelp,
  } = req.body;

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const internalMailOptions = {
    from: `"Landing Page Form" <${process.env.EMAIL_USER}>`,
    to: 'shivam@agsuitetech.com', // internal recipient
    subject: 'New Lead Captured from Landing Page',
    html: `
      <h2>New Form Submission</h2>
      <p><strong>Name:</strong> ${Name}</p>
      <p><strong>Company Name:</strong> ${CompanyName}</p>
      <p><strong>Email:</strong> ${Email}</p>
      <p><strong>Phone:</strong> ${Phone}</p>
      <p><strong>Role:</strong> ${Role}</p>
      <p><strong>Annual Revenue:</strong> ${AnnualRevenue}</p>
      <p><strong>Heard About Us:</strong> ${HeardAboutUs}</p>
      <p><strong>Help Needed:</strong> ${HowCanWeHelp}</p>
    `,
  };

  const userMailOptions = {
    from: `"AgSuite Sales Team" <${process.env.EMAIL_USER}>`,
    to: Email,
    subject: 'We Received Your Request - AgSuite',
    html: userMessage,
  };

  try {
    await transporter.sendMail(internalMailOptions);
    await transporter.sendMail(userMailOptions);
    res.status(200).json({ message: 'Emails sent successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Email failed to send' });
  }
});

module.exports = router;
