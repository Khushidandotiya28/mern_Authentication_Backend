import transporter from '../config/nodeMailer.js';

const sendEmail = async (to, subject, html) => {
  await transporter.sendMail({
    from: `"MERN Auth" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html,
  });
};

export default sendEmail;
