# 📧 Complete EmailJS Setup Guide - Step by Step

This is the most detailed guide possible for setting up EmailJS for your Community Event Scheduler email verification system. Follow every step exactly as described.

## 🎯 What You'll Accomplish
By the end of this guide, users will receive real verification emails when they sign up for your application.

---

## **STEP 1: Create Your EmailJS Account**

### 1.1 Go to EmailJS Website
1. Open your web browser
2. Navigate to: **https://emailjs.com**
3. You'll see the EmailJS homepage with a green "Start Now" button

### 1.2 Sign Up Process
1. Click the **"Start Now"** button (green button on the right side)
2. You'll be redirected to: `https://dashboard.emailjs.com/sign-up`
3. You'll see a sign-up form with three fields:
   - **Email**: Enter your email address
   - **Password**: Create a strong password (min 8 characters)
   - **Confirm Password**: Re-enter your password
4. Click the **"Sign Up"** button (blue button)
5. **Important**: Check your email inbox for a verification email from EmailJS
6. Click the verification link in the email to activate your account

### 1.3 Initial Login
1. Go back to **https://emailjs.com**
2. Click **"Login"** (top right corner)
3. Enter your email and password
4. Click **"Sign In"**
5. You'll now be in the EmailJS Dashboard

---

## **STEP 2: Add an Email Service**

### 2.1 Navigate to Email Services
1. In the EmailJS Dashboard, look at the left sidebar
2. Click on **"Email Services"** (second item in the menu)
3. You'll see a page titled "Email Services" with a blue **"Add New Service"** button

### 2.2 Choose Your Email Provider
1. Click the **"Add New Service"** button
2. You'll see a grid of email service providers:
   - **Gmail** (recommended for beginners)
   - **Outlook**
   - **Yahoo**
   - **Custom SMTP**
   - And others

**For Gmail (Most Common):**

### 2.3 Gmail Setup (Detailed)
1. Click on the **"Gmail"** tile
2. You'll see a form with these fields:
   - **Service ID**: Leave as auto-generated (e.g., `service_abc1234`)
   - **Service Name**: Enter something like "EventHub Gmail Service"
3. Click **"Connect Account"** (blue button)
4. **Google OAuth Screen Will Appear:**
   - You'll be redirected to Google's login page
   - Enter your Gmail email address
   - Click **"Next"**
   - Enter your Gmail password
   - Click **"Next"**
5. **Permission Screen:**
   - Google will show: "EmailJS wants to access your Google Account"
   - You'll see permissions listed (like "Send email on your behalf")
   - Click **"Continue"** or **"Allow"**
6. **Back to EmailJS:**
   - You'll be redirected back to EmailJS
   - You'll see a success message: "Service connected successfully"
   - **IMPORTANT**: Write down your **Service ID** (e.g., `service_abc1234`)

### 2.4 For Other Email Providers

**Outlook/Hotmail:**
1. Click "Outlook"
2. Enter your Outlook email and password
3. Follow similar OAuth process

**Yahoo:**
1. Click "Yahoo"
2. You may need to create an "App Password" in Yahoo settings first
3. Use the app password instead of your regular password

**Custom SMTP (Advanced):**
1. You'll need your SMTP server settings
2. Enter: Server, Port, Username, Password
3. Enable SSL/TLS as required

---

## **STEP 3: Create Email Template**

### 3.1 Navigate to Templates
1. In the left sidebar, click **"Email Templates"**
2. You'll see a page with existing templates (if any)
3. Click the **"Create New Template"** button (blue button)

### 3.2 Template Creation Screen
You'll see a form with several sections:

### 3.3 Template Settings (Top Section)
1. **Template Name**: Enter `EventHub Verification`
2. **Template ID**: Leave auto-generated (e.g., `template_xyz5678`)
   - **IMPORTANT**: Write this down!

### 3.4 Email Content Section

**Subject Line:**
```
Verify your EventHub account
```

**Email Body (HTML/Text):**
Copy and paste this EXACT content:

```html
Hi {{user_name}},

Welcome to {{community_name}}! 🎉

Please verify your email address to complete your registration and start creating amazing community events.

Your verification code is:

{{verification_code}}

⏰ This code will expire in 5 minutes.

If you didn't create an account with EventHub, please ignore this email.

Best regards,
The EventHub Team

---
EventHub - Bringing Communities Together
```

### 3.5 Template Variables Section
In the "Template Variables" section, you'll see a list. Make sure these variables are included:
- `{{user_name}}`
- `{{community_name}}`
- `{{verification_code}}`
- `{{to_email}}`

### 3.6 Save Template
1. Scroll to the bottom
2. Click **"Save"** (blue button)
3. You'll see a success message
4. **IMPORTANT**: Note your **Template ID** (e.g., `template_xyz5678`)

---

## **STEP 4: Get Your Public Key**

### 4.1 Navigate to Account Settings
1. In the left sidebar, scroll down
2. Click **"Account"** (at the bottom)
3. Click **"General"** (sub-menu item)

### 4.2 Find Public Key
1. On the Account page, look for a section called **"API Keys"**
2. You'll see:
   - **Public Key**: A string like `user_mnop9012`
   - **Private Key**: (Keep this secret!)
3. **IMPORTANT**: Copy your **Public Key** and write it down

---

## **STEP 5: Configure Your Application**

### 5.1 Open Your Project Files
1. Navigate to your project folder
2. Open the file: `components/email-service.tsx`

### 5.2 Update Configuration
Replace the placeholder values with your actual EmailJS credentials:

**BEFORE:**
```typescript
export const EMAIL_CONFIG = {
  SERVICE_ID: 'YOUR_EMAILJS_SERVICE_ID',
  TEMPLATE_ID: 'YOUR_EMAILJS_TEMPLATE_ID', 
  PUBLIC_KEY: 'YOUR_EMAILJS_PUBLIC_KEY',
};
```

**AFTER (with your actual values):**
```typescript
export const EMAIL_CONFIG = {
  SERVICE_ID: 'service_abc1234',        // Your actual Service ID
  TEMPLATE_ID: 'template_xyz5678',      // Your actual Template ID
  PUBLIC_KEY: 'user_mnop9012',          // Your actual Public Key
};
```

### 5.3 Save the File
1. Save the `email-service.tsx` file
2. If your development server is running, it should automatically reload

---

## **STEP 6: Testing Your Setup**

### 6.1 Test with Your Own Email
1. Start your application
2. Try to sign up with your own email address
3. Use these test details:
   - **Name**: Test User
   - **Email**: your-email@gmail.com (use your real email)
   - **Community**: Test Community
   - **Password**: password123

### 6.2 What Should Happen
1. **Signup Process:**
   - Click "Sign Up"
   - You should see: "Sending verification code..."
   - Modal should show: "Email sent successfully!"

2. **Check Your Email:**
   - Go to your email inbox
   - Look for an email from your Gmail account (or whatever service you used)
   - Subject should be: "Verify your EventHub account"
   - **Check spam folder if not in inbox**

3. **Email Content Should Show:**
   - Your name: "Hi Test User,"
   - Community name: "Welcome to Test Community!"
   - A 6-digit code like: "123456"

### 6.3 Complete Verification
1. Copy the 6-digit code from your email
2. Paste it into the verification modal
3. Click "Verify Email"
4. You should be logged in successfully

---

## **STEP 7: Troubleshooting Common Issues**

### 7.1 "Email Not Received" Issues

**Check Spam Folder:**
1. Go to your email spam/junk folder
2. Look for emails from your own email address
3. If found, mark as "Not Spam"

**Gmail Specific Issues:**
1. Check "All Mail" folder
2. Check "Sent" folder (emails appear here too)
3. Ensure you completed OAuth properly

**Delay Issues:**
- Emails can take 1-5 minutes to arrive
- Wait a bit before trying to resend

### 7.2 Configuration Errors

**"Service ID not found" Error:**
1. Double-check your Service ID in EmailJS dashboard
2. Make sure it matches exactly in `email-service.tsx`
3. Check for extra spaces or quotes

**"Template not found" Error:**
1. Verify Template ID in EmailJS dashboard
2. Ensure template is saved and active
3. Check template variables are correct

**"Unauthorized" Error:**
1. Verify your Public Key
2. Check if you're using Private Key by mistake
3. Ensure service is properly connected

### 7.3 Browser Console Errors

**Check Console:**
1. Press F12 in your browser
2. Go to "Console" tab
3. Look for red error messages
4. Common errors and solutions:

```
Error: "Failed to send email"
Solution: Check EmailJS service connection

Error: "Template variables missing"
Solution: Verify template includes required variables

Error: "Rate limit exceeded"
Solution: Wait a few minutes before trying again
```

### 7.4 Testing in Different Environments

**Different Email Providers:**
Test with:
- Gmail
- Outlook/Hotmail
- Yahoo
- Corporate emails

**Different Browsers:**
- Chrome
- Firefox
- Safari
- Edge

---

## **STEP 8: Production Considerations**

### 8.1 Rate Limits
**Free Plan Limits:**
- 200 emails per month
- 50 emails per day

**If You Need More:**
1. Go to EmailJS dashboard
2. Click "Billing" in sidebar
3. Upgrade to paid plan

### 8.2 Email Deliverability Tips

**Improve Delivery Rates:**
1. Use a custom domain email (not Gmail)
2. Set up SPF and DKIM records
3. Avoid spam trigger words
4. Keep email content professional

**Custom Domain Setup:**
1. Use your own domain email (e.g., noreply@yourdomain.com)
2. Configure SMTP settings in EmailJS
3. Verify domain ownership

### 8.3 Security Best Practices

**Environment Variables (Advanced):**
For production apps, consider using environment variables:

```typescript
export const EMAIL_CONFIG = {
  SERVICE_ID: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
  TEMPLATE_ID: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
  PUBLIC_KEY: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
};
```

**Rate Limiting:**
Implement rate limiting to prevent abuse:
- Limit verification requests per IP
- Add cooldown periods
- Monitor for unusual patterns

---

## **STEP 9: Verification Checklist**

Before going live, verify:

- [ ] EmailJS account created and verified
- [ ] Email service connected and working
- [ ] Template created with correct variables
- [ ] Service ID, Template ID, and Public Key noted down
- [ ] Configuration updated in `email-service.tsx`
- [ ] Test email sent and received successfully
- [ ] Verification code works in application
- [ ] Email appears in inbox (not spam)
- [ ] Email formatting looks professional
- [ ] All required variables populate correctly

---

## **STEP 10: Going Live**

### 10.1 Final Tests
1. Test with multiple email providers
2. Test with different devices/browsers
3. Verify spam folder behavior
4. Test error scenarios (wrong codes, expired codes)

### 10.2 Monitor Usage
1. Check EmailJS dashboard regularly
2. Monitor email delivery rates
3. Watch for error patterns
4. Track user verification success rates

### 10.3 User Support
Prepare for user questions:
- "I didn't receive the email" → Check spam folder
- "The code doesn't work" → Check if expired/typed correctly
- "Can I use a different email?" → Yes, go back to signup

---

## 🎉 Congratulations!

You now have a fully functional email verification system! Users will receive professional verification emails when they sign up for your Community Event Scheduler.

### Quick Reference Card:
```
EmailJS Dashboard: https://dashboard.emailjs.com
Your Service ID: service_abc1234
Your Template ID: template_xyz5678
Your Public Key: user_mnop9012
Configuration File: components/email-service.tsx
```

### Need Help?
- EmailJS Documentation: https://docs.emailjs.com/
- EmailJS Support: https://help.emailjs.com/
- Community Forums: https://github.com/emailjs

---

**Remember**: Keep your Private Key secret and never commit API keys to public repositories!