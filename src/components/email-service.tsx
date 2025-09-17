// Email Service Configuration for EventHub
// Replace these values with your actual EmailJS service details

export const EMAIL_CONFIG = {
  // IMPORTANT: Replace these with your actual EmailJS credentials
  // Get these from your EmailJS dashboard (https://dashboard.emailjs.com/)
  SERVICE_ID: 'service_f32utx6',      // Paste your Service ID here (starts with 'service_')
  TEMPLATE_ID: 'template_tmvk5bo',    // Paste your Template ID here (starts with 'template_')
  PUBLIC_KEY: '_QE02N87tCQnFcDMQ',      // Paste your Public Key here (starts with 'user_')
  
  // Example of what it should look like after you fill it in:
  // SERVICE_ID: 'service_abc1234',
  // TEMPLATE_ID: 'template_xyz5678', 
  // PUBLIC_KEY: 'user_mnop9012',
};

// Email template variables that will be sent to EmailJS
// Make sure your EmailJS template includes these variables:
export const EMAIL_TEMPLATE_VARS = {
  to_email: '{{to_email}}',           // Recipient email
  user_name: '{{user_name}}',         // User's name
  verification_code: '{{verification_code}}', // 6-digit code
  community_name: '{{community_name}}', // Community name
};

/* 
EMAILJS SETUP INSTRUCTIONS:

1. Go to https://emailjs.com and create a free account
2. Add an email service (Gmail, Outlook, etc.)
3. Create an email template with this content:

Subject: Verify your EventHub account

Hi {{user_name}},

Welcome to {{community_name}}! Please verify your email address to complete your registration.

Your verification code is: {{verification_code}}

This code will expire in 5 minutes.

If you didn't create an account with EventHub, please ignore this email.

Best regards,
The EventHub Team

4. Replace the values in EMAIL_CONFIG above with your actual IDs
5. Test the email functionality

TEMPLATE VARIABLES TO USE IN EMAILJS:
- {{to_email}} - Recipient's email address
- {{user_name}} - User's display name
- {{verification_code}} - 6-digit verification code
- {{community_name}} - Name of their community

EMAIL SERVICE PROVIDERS SUPPORTED:
- Gmail
- Outlook/Hotmail
- Yahoo
- Custom SMTP
- And many more...
*/