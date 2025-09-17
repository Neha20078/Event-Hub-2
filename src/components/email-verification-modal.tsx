import React, { useState, useEffect } from 'react';
import { Mail, ArrowLeft, CheckCircle, AlertCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { EMAIL_CONFIG } from './email-service';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { useApp } from '../App';

export function EmailVerificationModal() {
  const { 
    isEmailVerificationOpen, 
    setIsEmailVerificationOpen, 
    pendingUser, 
    setPendingUser,
    setUser,
    setIsAuthModalOpen 
  } = useApp();
  
  const [verificationCode, setVerificationCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [isResending, setIsResending] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
  const [canResend, setCanResend] = useState(false);
  const [emailSendingError, setEmailSendingError] = useState('');
  const [emailSentSuccessfully, setEmailSentSuccessfully] = useState(false);
  const [isInitialEmailSending, setIsInitialEmailSending] = useState(false);

  // Timer for resend cooldown
  useEffect(() => {
    if (timeLeft > 0 && isEmailVerificationOpen) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      setCanResend(true);
    }
  }, [timeLeft, isEmailVerificationOpen]);

  // Generate a random 6-digit verification code
  const generateVerificationCode = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
  };

  // Send verification email using EmailJS
  const sendVerificationEmail = async (email: string) => {
    // Validate email before proceeding
    if (!email || typeof email !== 'string' || !email.includes('@')) {
      console.error('❌ Invalid email provided to sendVerificationEmail:', email);
      throw new Error('Invalid email address provided');
    }

    console.log('📧 Starting verification email process for:', email);
    
    const code = generateVerificationCode();
    
    // Store the verification code and timestamp
    localStorage.setItem(`verification_${email}`, code);
    localStorage.setItem(`verification_${email}_timestamp`, Date.now().toString());
    
    console.log('📧 Generated verification code:', code);
    console.log('📧 Stored verification data for email:', email);
    
    try {
      // EmailJS configuration from email-service.tsx
      const { SERVICE_ID: serviceId, TEMPLATE_ID: templateId, PUBLIC_KEY: publicKey } = EMAIL_CONFIG;
      
      // Check if EmailJS is configured
      if (serviceId === 'YOUR_EMAILJS_SERVICE_ID' || 
          templateId === 'YOUR_EMAILJS_TEMPLATE_ID' || 
          publicKey === 'YOUR_EMAILJS_PUBLIC_KEY' ||
          serviceId === 'YOUR_ACTUAL_SERVICE_ID_HERE' ||
          templateId === 'YOUR_ACTUAL_TEMPLATE_ID_HERE' ||
          publicKey === 'YOUR_ACTUAL_PUBLIC_KEY_HERE') {
        
        // Fallback to console for demo purposes when EmailJS is not configured
        console.log(`📧 DEMO MODE: Verification code for ${email}: ${code}`);
        console.log(`📧 To enable real email sending, configure EmailJS in email-verification-modal.tsx`);
        
        // Show user-friendly message about demo mode
        const demoMessage = `Demo Mode: Check browser console for verification code`;
        setTimeout(() => {
          alert(demoMessage + `\nCode: ${code}`);
        }, 1000);
        
        return true;
      }

      // Email template parameters - EmailJS specific format
      const templateParams = {
        // Primary recipient field (this is the most important one!)
        to_email: email.trim(),    // Clean the email address
        
        // Alternative recipient field names (EmailJS sometimes uses different names)
        reply_to: email.trim(),
        user_email: email.trim(),
        email: email.trim(),       // Some templates use just 'email'
        
        // Content variables
        to_name: pendingUser?.name || 'User',
        user_name: pendingUser?.name || 'User',
        verification_code: code,
        community_name: pendingUser?.communityName || 'EventHub Community',
        
        // Additional context for EmailJS
        from_name: 'EventHub Team',
        subject: 'Verify your EventHub account'
      };

      console.log('📧 === EMAIL SENDING DEBUG INFO ===');
      console.log('📧 Recipient email:', email);
      console.log('📧 Email after trim:', email.trim());
      console.log('📧 Template parameters:', JSON.stringify(templateParams, null, 2));
      console.log('📧 EmailJS Service ID:', serviceId);
      console.log('📧 EmailJS Template ID:', templateId);
      console.log('📧 EmailJS Public Key (first 5 chars):', publicKey.substring(0, 5) + '...');
      console.log('📧 PendingUser object:', pendingUser);

      // Initialize EmailJS with public key (important for some configurations)
      console.log('📧 Initializing EmailJS with public key...');
      emailjs.init(publicKey);
      
      // Final validation before sending
      if (!email || !email.includes('@') || email.length < 5) {
        console.error('❌ Final email validation failed:', email);
        throw new Error(`Invalid email address: ${email}`);
      }
      
      // Send email using EmailJS with comprehensive logging
      console.log('📧 === ATTEMPTING TO SEND EMAIL ===');
      console.log('📧 Calling emailjs.send() with:');
      console.log('  - Service ID:', serviceId);
      console.log('  - Template ID:', templateId);
      console.log('  - Parameters:', templateParams);
      console.log('  - Public Key:', publicKey);
      
      // Make the actual EmailJS call
      const response = await emailjs.send(serviceId, templateId, templateParams, publicKey);
      
      console.log('✅ === EMAIL SENT SUCCESSFULLY ===');
      console.log('✅ EmailJS Response:', response);
      console.log('✅ Status:', response.status);
      console.log('✅ Text:', response.text);
      console.log('✅ Email sent to:', email);
      
      console.log(`✅ Verification email sent successfully to ${email}`);
      return true;
      
    } catch (error) {
      console.error('Failed to send verification email:', error);
      
      // More detailed error logging
      if (error && typeof error === 'object') {
        console.error('Error details:', error);
        console.error('Error status:', (error as any).status);
        console.error('Error text:', (error as any).text);
      }
      
      // Fallback to console display on email service failure
      console.log(`📧 FALLBACK: Verification code for ${email}: ${code}`);
      alert(`Email service error: ${(error as any)?.text || 'Unknown error'}\n\nYour verification code is: ${code}`);
      
      // Don't throw error, but let user know about fallback
      throw error; // This will trigger the error handling in the calling function
    }
  };

  // Initialize verification when modal opens
  useEffect(() => {
    if (isEmailVerificationOpen && pendingUser?.email) {
      console.log('📧 Email verification modal opened for:', pendingUser.email);
      console.log('📧 Pending user data:', pendingUser);
      sendInitialVerificationEmail();
      setTimeLeft(300);
      setCanResend(false);
      setEmailSendingError('');
      setEmailSentSuccessfully(false);
    } else if (isEmailVerificationOpen && !pendingUser?.email) {
      console.error('❌ Email verification modal opened but no pending user email found');
      setEmailSendingError('No email address found. Please try signing up again.');
    }
  }, [isEmailVerificationOpen, pendingUser]);

  const sendInitialVerificationEmail = async () => {
    if (!pendingUser?.email) {
      console.error('❌ No pending user email found');
      setEmailSendingError('No email address found. Please try signing up again.');
      return;
    }

    console.log('📧 Starting verification email send for:', pendingUser.email);
    setIsInitialEmailSending(true);
    try {
      await sendVerificationEmail(pendingUser.email);
      setEmailSentSuccessfully(true);
      console.log('✅ Initial verification email sent successfully');
    } catch (error) {
      console.error('❌ Failed to send initial verification email:', error);
      setEmailSendingError('Failed to send verification email. Please try resending.');
    } finally {
      setIsInitialEmailSending(false);
    }
  };

  const handleVerification = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    if (!verificationCode.trim()) {
      setError('Please enter the verification code');
      setIsLoading(false);
      return;
    }

    if (verificationCode.length !== 6) {
      setError('Verification code must be 6 digits');
      setIsLoading(false);
      return;
    }

    // Simulate API verification
    setTimeout(() => {
      const storedCode = localStorage.getItem(`verification_${pendingUser.email}`);
      const timestamp = localStorage.getItem(`verification_${pendingUser.email}_timestamp`);
      
      if (!storedCode || !timestamp) {
        setError('Verification code expired. Please request a new one.');
        setIsLoading(false);
        return;
      }

      // Check if code expired (5 minutes)
      const codeAge = Date.now() - parseInt(timestamp);
      if (codeAge > 300000) { // 5 minutes
        setError('Verification code expired. Please request a new one.');
        setIsLoading(false);
        return;
      }

      if (verificationCode !== storedCode) {
        setError('Invalid verification code. Please try again.');
        setIsLoading(false);
        return;
      }

      // Verification successful
      const verifiedUser = {
        ...pendingUser,
        isEmailVerified: true
      };

      // Save to localStorage as verified user
      const users = JSON.parse(localStorage.getItem('eventHub_users') || '[]');
      users.push(verifiedUser);
      localStorage.setItem('eventHub_users', JSON.stringify(users));

      // Clean up verification data
      localStorage.removeItem(`verification_${pendingUser.email}`);
      localStorage.removeItem(`verification_${pendingUser.email}_timestamp`);

      // Set user in app context (exclude password)
      const userForContext = {
        id: verifiedUser.id,
        name: verifiedUser.name,
        email: verifiedUser.email,
        communityName: verifiedUser.communityName,
        isEmailVerified: verifiedUser.isEmailVerified,
        notificationPreferences: verifiedUser.notificationPreferences
      };

      setUser(userForContext);
      setIsEmailVerificationOpen(false);
      setPendingUser(null);
      setVerificationCode('');
      setIsLoading(false);
    }, 1500);
  };

  const handleResendCode = async () => {
    if (!canResend || !pendingUser?.email) return;
    
    setIsResending(true);
    setError('');
    setEmailSendingError('');

    try {
      await sendVerificationEmail(pendingUser.email);
      setTimeLeft(300);
      setCanResend(false);
      setVerificationCode('');
      setEmailSentSuccessfully(true);
    } catch (error) {
      setEmailSendingError('Failed to resend verification email. Please try again.');
    } finally {
      setIsResending(false);
    }
  };

  const handleGoBack = () => {
    setIsEmailVerificationOpen(false);
    setIsAuthModalOpen(true);
    setVerificationCode('');
    setError('');
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  return (
    <Dialog open={isEmailVerificationOpen} onOpenChange={setIsEmailVerificationOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Mail className="w-5 h-5 text-primary" />
            <span>Verify Your Email</span>
          </DialogTitle>
          <DialogDescription>
            {pendingUser?.email ? (
              <>
                We've sent a verification code to{' '}
                <span className="font-medium text-foreground">{pendingUser.email}</span>
              </>
            ) : (
              <span className="text-red-600">
                ⚠️ No email address found. Please try signing up again.
              </span>
            )}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Info Box */}
          <div className="bg-muted rounded-lg p-4 space-y-2">
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">Check your email</span>
            </div>
            {isInitialEmailSending ? (
              <div className="text-sm text-muted-foreground flex items-center space-x-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
                <span>Sending verification code to <strong>{pendingUser?.email || 'unknown email'}</strong>...</span>
              </div>
            ) : (
              <span className="text-sm text-muted-foreground">
                {pendingUser?.email ? (
                  <>
                    We've sent a 6-digit verification code to <strong>{pendingUser.email}</strong>. 
                    Enter the code below to verify your account. The code will expire in {formatTime(timeLeft)}.
                  </>
                ) : (
                  <span className="text-red-600">
                    ⚠️ No email address found. Please go back and try signing up again.
                  </span>
                )}
              </span>
            )}
            
            {/* Email sending success */}
            {emailSentSuccessfully && (
              <div className="bg-green-50 border border-green-200 rounded p-3 mt-3">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-green-800">
                    <strong>Email sent successfully!</strong> Check your inbox!!
                  </span>
                </div>
              </div>
            )}

            {/* Email sending error */}
            {emailSendingError && (
              <div className="bg-red-50 border border-red-200 rounded p-3 mt-3">
                <div className="flex items-center space-x-2">
                  <AlertCircle className="w-4 h-4 text-red-600" />
                  <span className="text-sm text-red-800">{emailSendingError}</span>
                </div>
              </div>
            )}

            {/* EmailJS Configuration Info */}
            <div className="bg-blue-50 border border-blue-200 rounded p-3 mt-3">
              <div className="text-xs text-blue-800">
                
              </div>
              <div className="mt-2 space-y-1">
                <div className="text-xs text-blue-700">
                 
                </div>
               
               
              </div>
            </div>
          </div>

          <form onSubmit={handleVerification} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="verification-code">Verification Code</Label>
              <Input
                id="verification-code"
                type="text"
                placeholder="Enter 6-digit code"
                value={verificationCode}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, '').slice(0, 6);
                  setVerificationCode(value);
                  setError('');
                }}
                className="text-center text-lg tracking-widest"
                maxLength={6}
                disabled={isLoading}
                autoComplete="one-time-code"
              />
              {error && (
                <div className="flex items-center space-x-2 text-sm text-destructive">
                  <AlertCircle className="w-4 h-4" />
                  <span>{error}</span>
                </div>
              )}
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={isLoading || verificationCode.length !== 6}
            >
              {isLoading ? 'Verifying...' : 'Verify Email'}
            </Button>
          </form>

          {/* Resend Section */}
          <div className="text-center space-y-3">
            <p className="text-sm text-muted-foreground">
              Didn't receive the code?
            </p>
            
            {canResend ? (
              <Button
                variant="outline"
                onClick={handleResendCode}
                disabled={isResending}
                className="w-full"
              >
                {isResending ? 'Sending...' : 'Resend Code'}
              </Button>
            ) : (
              <Button
                variant="outline"
                disabled
                className="w-full"
              >
                Resend in {formatTime(timeLeft)}
              </Button>
            )}
          </div>

          {/* Back to Sign Up */}
          <div className="text-center">
            <Button
              variant="ghost"
              onClick={handleGoBack}
              className="text-sm"
              disabled={isLoading}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Sign Up
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}