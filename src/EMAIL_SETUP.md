# Email Verification Setup Guide

This Community Event Scheduler includes email verification functionality using EmailJS. Follow this guide to enable real email sending for user verification.

## 🚀 Quick Setup

### Step 1: Create EmailJS Account
1. Go to [EmailJS.com](https://emailjs.com) and create a free account
2. Verify your email address

### Step 2: Add Email Service
1. Go to **Email Services** in your EmailJS dashboard
2. Click **Add New Service**
3. Choose your email provider (Gmail, Outlook, Yahoo, etc.)
4. Follow the setup instructions for your provider
5. Note down your **Service ID** (e.g., `service_abc1234`)

### Step 3: Create Email Template
1. Go to **Email Templates** in your dashboard
2. Click **Create New Template**
3. Use this template content:

```
Subject: Verify your EventHub account

Hi {{user_name}},

Welcome to {{community_name}}! Please verify your email address to complete your registration.

Your verification code is: {{verification_code}}

This code will expire in 5 minutes.

If you didn't create an account with EventHub, please ignore this email.

Best regards,
The EventHub Team
```

4. Save the template and note down your **Template ID** (e.g., `template_xyz5678`)

### Step 4: Get Public Key
1. Go to **Account** → **General** in your dashboard
2. Find your **Public Key** (e.g., `user_mnop9012`)

### Step 5: Configure Your Application
1. Open `components/email-service.tsx`
2. Replace the placeholder values:

```typescript
export const EMAIL_CONFIG = {
  SERVICE_ID: 'service_abc1234',    // Your actual service ID
  TEMPLATE_ID: 'template_xyz5678',  // Your actual template ID
  PUBLIC_KEY: 'user_mnop9012',      // Your actual public key
};
```

3. Save the file

## ✅ Testing

1. Try signing up with a real email address
2. Check your inbox (and spam folder) for the verification code
3. Enter the code to complete verification

## 📧 Supported Email Providers

- **Gmail** - Recommended for development
- **Outlook/Hotmail**
- **Yahoo Mail**
- **Custom SMTP** - For production use
- **SendGrid, Mailgun, etc.** - Professional email services

## 🔒 Security Considerations

- **Free Plan Limits**: EmailJS free plan includes 200 emails/month
- **Rate Limiting**: Consider implementing rate limiting for production
- **API Keys**: Keep your EmailJS keys secure
- **Email Validation**: The app includes basic email format validation

## 🛠️ Advanced Configuration

### Custom Email Templates
You can customize the email template in your EmailJS dashboard:
- Add your branding/logo
- Customize colors and styling
- Add additional information
- Support multiple languages

### Error Handling
The app includes fallback mechanisms:
- Console logging when EmailJS is not configured
- Error messages for failed email sends
- Automatic retry functionality

### Production Recommendations
1. **Upgrade EmailJS Plan**: For higher volume
2. **Custom Domain**: Use your own domain for emails
3. **Email Analytics**: Track open rates and delivery
4. **A/B Testing**: Test different email templates

## 🐛 Troubleshooting

### Email Not Received
- Check spam/junk folder
- Verify email address is correct
- Check EmailJS dashboard for delivery status
- Ensure email service is properly configured

### Console Errors
- Verify all IDs are correctly configured
- Check browser console for detailed error messages
- Ensure EmailJS service is active

### Common Issues
1. **Service ID wrong**: Double-check in EmailJS dashboard
2. **Template variables**: Ensure template includes required variables
3. **Public Key**: Must be from the correct EmailJS account
4. **Email service**: Must be properly authenticated

## 📞 Support
- [EmailJS Documentation](https://docs.emailjs.com/)
- [EmailJS Support](https://help.emailjs.com/)
- Check browser console for error details

---

**Note**: While EmailJS is configured, the app will fall back to console/popup display for demonstration purposes when EmailJS credentials are not properly set up.