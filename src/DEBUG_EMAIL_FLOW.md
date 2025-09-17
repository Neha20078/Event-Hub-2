# 📧 Email Flow Debugging - What Should Happen

## ✅ **Correct Flow:**

### **Step 1: User Signs Up**
1. User fills out signup form with email: `user@example.com`
2. User clicks "Create Account"
3. Auth modal creates `newUser` object with email
4. `setPendingUser(newUser)` stores the user data
5. Auth modal closes, Email verification modal opens

### **Step 2: Email Verification Modal Opens**
1. Modal receives `pendingUser` from context
2. Modal extracts `pendingUser.email`
3. Modal calls `sendInitialVerificationEmail()`
4. Function calls `sendVerificationEmail(pendingUser.email)`

### **Step 3: EmailJS Sends Email**
1. Function validates email address
2. Generates 6-digit verification code
3. Creates EmailJS template parameters with email
4. Calls `emailjs.send()` with parameters
5. EmailJS sends email to user's inbox

## 🔍 **Debug Console Messages You Should See:**

### **When Signup Works:**
```
📧 Email verification modal opened for: user@example.com
📧 Pending user data: {id: "...", name: "...", email: "user@example.com", ...}
📧 Starting verification email send for: user@example.com
📧 Starting verification email process for: user@example.com
📧 Generated verification code: 123456
📧 Stored verification data for email: user@example.com
```

### **When EmailJS Sends Successfully:**
```
📧 === EMAIL SENDING DEBUG INFO ===
📧 Recipient email: user@example.com
📧 Email after trim: user@example.com
📧 Template parameters: {
  "to_email": "user@example.com",
  "reply_to": "user@example.com",
  "user_name": "John Doe",
  "verification_code": "123456",
  "community_name": "My Community"
}
📧 EmailJS Service ID: service_f32utx6
📧 EmailJS Template ID: template_tmvk5bo
📧 === ATTEMPTING TO SEND EMAIL ===
✅ === EMAIL SENT SUCCESSFULLY ===
✅ EmailJS Response: {status: 200, text: "OK"}
```

## ❌ **Error Messages You Might See:**

### **No Pending User:**
```
❌ Email verification modal opened but no pending user email found
❌ No pending user email found
```
**Fix:** Check signup form is properly creating pendingUser

### **Invalid Email:**
```
❌ Invalid email provided to sendVerificationEmail: undefined
❌ Final email validation failed: undefined
```
**Fix:** Check email is being passed from signup form

### **EmailJS Error:**
```
❌ Failed to send verification email: {status: 422, text: "The recipients address is empty"}
```
**Fix:** Check EmailJS template configuration

## 🎯 **Quick Test Steps:**

### **Test 1: Basic Flow**
1. Open browser DevTools (F12) → Console tab
2. Try signing up with: `test@example.com`
3. Check console for debug messages above
4. Tell me what messages you see

### **Test 2: Check PendingUser**
After clicking "Create Account", you should see:
```
📧 Pending user data: {
  id: "1234567890",
  name: "Test User", 
  email: "test@example.com",
  communityName: "Test Community",
  isEmailVerified: false
}
```

### **Test 3: Check Email Parameter**
Look for this specific line:
```
📧 Recipient email: test@example.com
```

If you see `undefined` or `null` instead of your email, that's the problem!

## 🔧 **Most Common Issues:**

### **Issue 1: Email is undefined**
- **Symptom:** Console shows `undefined` for email
- **Cause:** Signup form not properly passing email
- **Solution:** Check auth-modal.tsx signup form

### **Issue 2: PendingUser is null**
- **Symptom:** Console shows "no pending user email found"
- **Cause:** setPendingUser not being called
- **Solution:** Check auth-modal.tsx signup handler

### **Issue 3: EmailJS "recipients address empty"**
- **Symptom:** Email exists but EmailJS rejects it
- **Cause:** EmailJS template not configured for recipient
- **Solution:** Fix EmailJS template "To Email" field

## 📞 **What to Share:**

When testing, copy/paste these console messages:

1. **All messages starting with** `📧`
2. **Any error messages** in red
3. **The specific email address** you're testing with
4. **Whether the email verification modal opens**

## 🎉 **Success Checklist:**

- [ ] Console shows pending user email correctly
- [ ] Console shows "EMAIL SENT SUCCESSFULLY"  
- [ ] No error messages in console
- [ ] Email verification modal opens
- [ ] You receive email in inbox
- [ ] Email contains verification code

**Start with Test 1 and share the console output!** 🚀