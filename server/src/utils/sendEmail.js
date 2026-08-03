import nodemailer from 'nodemailer';

export const sendEmail = async ({ to, subject, html, text }) => {
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.mailtrap.io',
      port: parseInt(process.env.SMTP_PORT || '2525'),
      auth: {
        user: process.env.SMTP_USER || 'mock_user',
        pass: process.env.SMTP_PASS || 'mock_pass',
      },
    });

    const info = await transporter.sendMail({
      from: `"LUXORA Concierge" <${process.env.EMAIL_FROM || 'concierge@luxora.com'}>`,
      to,
      subject,
      text: text || '',
      html,
    });

    console.log(`✉️ Email dispatched to ${to}. Message ID: ${info.messageId}`);
    return true;
  } catch (error) {
    console.warn(`⚠️ Email delivery notice (mock mode active): ${error.message}`);
    return false;
  }
};
