import { Resend } from 'resend';

// Get a free API key from resend.com
const resend = new Resend('re_your_api_key_here');

export const sendWelcomeEmail = async (email, name, bike) => {
  try {
    await resend.emails.send({
      from: 'onboarding@resend.dev', // Use this for testing
      to: email,
      subject: 'Registration Successful!',
      react: WelcomeEmail({ name, bike }),
    });
  } catch (error) {
    console.error("Email failed:", error);
  }
};