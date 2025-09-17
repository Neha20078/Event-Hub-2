# 🔧 Email Debug Guide - Step by Step

## 🎯 **How to Debug the Email Issue**

### **Step 1: Check the Signup Flow**
1. **Open browser DevTools** (F12)
2. **Go to Console tab**
3. **Try signing up** with a real email
4. **Look for these messages:**

```
📧 Email verification modal opened for: your-email@domain.com
📧 Pending user data: {name: "...", email: "...", ...}
📧 Starting verification email process for: your-email@domain.com
📧 Generated verification code: 123456
```

### **Step 2: Check EmailJS Parameters**
Look for this detailed output in console:

```
📧 === EMAIL SENDING DEBUG INFO ===
📧 Recipient email: your-email@domain.com
📧 Template parameters: {
  "to_email": "your-email@domain.com",
  "reply_to": "your-email@domain.com",
  "user_name": "Your Name",
  "verification_code": "123456",
  "community_name": "Your Community"
}
📧 EmailJS Service ID: service_f32utx6
📧 EmailJS Template ID: template_tmvk5bo
```

### **Step 3: Check EmailJS Call**
Look for this output:

```
📧 === ATTEMPTING TO SEND EMAIL ===
📧 Calling emailjs.send() with:
  - Service ID: service_f32utx6
  - Template ID: template_tmvk5bo
  - Parameters: {...}
  - Public Key: _QE02N87tCQnFcDMQ
```

### **Step 4: Check Response**
**✅ Success looks like:**
```
✅ === EMAIL SENT SUCCESSFULLY ===
✅ EmailJS Response: {status: 200, text: "OK"}
✅ Email sent to: your-email@domain.com
```

**❌ Error looks like:**
```
❌ Failed to send verification email: {status: 422, text: "The recipients address is empty"}
```

## 🚨 **Common Issues & Solutions**

### **Issue 1: "No pending user email found"**
**Cause:** Email not being passed from signup form
**Solution:** Check that signup form is properly setting pendingUser

### **Issue 2: "Invalid email address provided"**
**Cause:** Email is empty, null, or malformed
**Solution:** Check email validation in signup form

### **Issue 3: "Recipients address is empty"**
**Cause:** EmailJS template configuration issue
**Solution:** Update EmailJS template settings

## 🎯 **EmailJS Template Fix (Most Likely Solution)**

### **Step 1: Go to EmailJS Dashboard**
1. Visit: https://dashboard.emailjs.com
2. Click "Email Templates"
3. Edit template: `template_tmvk5bo`

### **Step 2: Configure Recipient Fields**
In the template settings (top section), enter:

```
To Email: {{to_email}}
To Name: {{user_name}}
Subject: Verify your EventHub account
```

### **Step 3: Email Body Content**
Use this in the email body:

```html
Hi {{user_name}},

Welcome to {{community_name}}! 🎉

Please verify your email address to complete your registration.

Your verification code is: {{verification_code}}

This code will expire in 5 minutes.

If you didn't create an account with EventHub, please ignore this email.

Best regards,
The EventHub Team
```

## 🔍 **Test Process**

### **Quick Test:**
1. **Sign up** with a real email address
2. **Check browser console** for debug messages
3. **Check email inbox** (including spam folder)
4. **Report results**

### **What to Tell Me:**
If it still doesn't work, copy/paste:

1. **Console output** from "📧 === EMAIL SENDING DEBUG INFO ===" 
2. **Any error messages** in red
3. **Your EmailJS template "To Email" field** content
4. **Whether you receive any emails**

## 🎉 **Success Indicators**

You'll know it's working when:
- ✅ Console shows "✅ === EMAIL SENT SUCCESSFULLY ==="
- ✅ No "recipients address is empty" errors
- ✅ You receive email in your inbox
- ✅ Email contains the verification code
- ✅ Code verification works in the app

## 📞 **Most Likely Fixes**

**90% of the time, it's one of these:**

1. **EmailJS Template "To Email" field** is empty or wrong
   - **Fix:** Put `{{to_email}}` in the "To Email" field

2. **EmailJS Service not connected**
   - **Fix:** Reconnect your email service in EmailJS dashboard

3. **Wrong template variables**
   - **Fix:** Use the exact variables shown above

**Try the EmailJS template fix first!** 🚀