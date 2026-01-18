// // src/Pages/SignupOtp.jsx (COMPLETELY FIXED VERSION)
// import React, { useState, useEffect } from 'react';
// import { useSignUp } from '@clerk/clerk-react';
// import { useNavigate } from 'react-router-dom';
// import "../Styles/SignupOtp.css";

// const SignupOtp = () => {
//   const [code, setCode] = useState('');
//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [resendTimer, setResendTimer] = useState(30);
//   const [verificationStatus, setVerificationStatus] = useState('');
  
//   const { isLoaded, signUp, setActive } = useSignUp();
//   const navigate = useNavigate();

//   // Get email from sessionStorage
//   const email = sessionStorage.getItem('signup_email') || '';

//   useEffect(() => {
//     if (resendTimer > 0) {
//       const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
//       return () => clearTimeout(timer);
//     }
//   }, [resendTimer]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');
//     setLoading(true);

//     try {
//       console.log('Verifying code:', code);

//       if (!isLoaded || !signUp) {
//         throw new Error('Authentication service not ready');
//       }

//       // 1. First attempt email verification
//       const verificationResult = await signUp.attemptEmailAddressVerification({
//         code: code,
//       });

//       console.log('Verification result status:', verificationResult.status);
//       setVerificationStatus(verificationResult.status);

//       // 2. If verification is complete, we need to complete the signup
//       if (verificationResult.status === 'complete') {
//         // Complete the signup process
//         const completeResult = await signUp.completeSignUp();
        
//         console.log('Complete signup result:', completeResult.status);
        
//         if (completeResult.status === 'complete') {
//           // Set the user as active
//           if (completeResult.createdSessionId) {
//             await setActive({ session: completeResult.createdSessionId });
//           }
          
//           // Clear session storage
//           sessionStorage.removeItem('signup_email');
          
//           // Navigate to credentials page
//           navigate('/signup-credentials');
//           return;
//         } else {
//           throw new Error('Signup completion failed');
//         }
//       } 
//       // 3. If verification succeeded but signup is not complete
//       else if (verificationResult.status === 'missing_requirements') {
//         // Email verified but need more info (name, password)
//         console.log('Email verified, need more info');
        
//         // Clear session storage
//         sessionStorage.removeItem('signup_email');
        
//         // Navigate to credentials page
//         navigate('/signup-credentials');
//         return;
//       }
//       else {
//         throw new Error(`Unexpected status: ${verificationResult.status}`);
//       }

//     } catch (err) {
//       console.error('Verification error details:', err);
      
//       // Handle specific error cases
//       if (err.errors?.[0]?.code === 'verification_verified') {
//         setError('This email was already verified. Please proceed to credentials page.');
        
//         // If already verified, try to complete signup
//         setTimeout(() => {
//           sessionStorage.removeItem('signup_email');
//           navigate('/signup-credentials');
//         }, 2000);
//       } 
//       else if (err.errors?.[0]?.code === 'verification_expired') {
//         setError('Code expired. Please request a new one.');
//       }
//       else if (err.message?.includes('already been verified')) {
//         setError('Email already verified. Redirecting...');
//         setTimeout(() => {
//           sessionStorage.removeItem('signup_email');
//           navigate('/signup-credentials');
//         }, 1500);
//       }
//       else {
//         setError(err.errors?.[0]?.message || err.message || 'Invalid verification code.');
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleResendCode = async () => {
//     try {
//       if (!isLoaded || !signUp) {
//         throw new Error('Authentication service not ready');
//       }

//       await signUp.prepareEmailAddressVerification({ 
//         strategy: 'email_code' 
//       });
      
//       setResendTimer(30);
//       setError('');
//       setCode('');
//       console.log('New verification code sent to:', email);
//     } catch (err) {
//       setError('Failed to resend code. Please try again.');
//     }
//   };

//   const handleStartOver = () => {
//     sessionStorage.removeItem('signup_email');
//     // Force clear Clerk session
//     if (signUp && signUp.id) {
//       // Clerk doesn't have a direct reset method, so we'll just navigate
//     }
//     navigate('/sign-up');
//   };

//   return (
//     <div className="signup-otp-container">
//       <div className="signup-otp-card">
//         <div className="otp-icon">📧</div>
        
//         <h1 className="title">Enter Verification Code</h1>
//         <p className="subtitle">
//           Code sent to: <span className="email-address">{email}</span>
//         </p>
        
//         {verificationStatus && (
//           <div className="status-info">
//             Status: <span className="status-value">{verificationStatus}</span>
//           </div>
//         )}
        
//         <form onSubmit={handleSubmit} className="otp-form">
//           <div className="code-input-group">
//             <label htmlFor="code" className="label">6-Digit Code</label>
//             <input
//               type="text"
//               id="code"
//               value={code}
//               onChange={(e) => {
//                 const value = e.target.value.replace(/\D/g, '').slice(0, 6);
//                 setCode(value);
//               }}
//               placeholder="123456"
//               className="code-input"
//               required
//               autoFocus
//               maxLength={6}
//               inputMode="numeric"
//             />
//             <p className="input-hint">Enter the 6-digit code from your email</p>
//           </div>
          
//           <div className="debug-info">
//             <p>Code: {code.padEnd(6, '_').split('').join(' ')}</p>
//             <p>Clerk: {isLoaded ? '✅ Loaded' : '⏳ Loading'}</p>
//           </div>
          
//           {error && (
//             <div className="error-message">
//               <strong>Error:</strong> {error}
//               {error.includes('already verified') && (
//                 <div style={{ marginTop: '10px' }}>
//                   <p>Redirecting automatically...</p>
//                   <button 
//                     onClick={() => navigate('/signup-credentials')}
//                     className="proceed-btn"
//                   >
//                     Proceed Now
//                   </button>
//                 </div>
//               )}
//             </div>
//           )}
          
//           <button 
//             type="submit" 
//             className="verify-btn"
//             disabled={loading || code.length !== 6}
//           >
//             {loading ? 'Verifying...' : 'Verify Email'}
//           </button>
//         </form>
        
//         <div className="resend-section">
//           {resendTimer > 0 ? (
//             <p className="resend-timer">
//               Resend code in {resendTimer}s
//             </p>
//           ) : (
//             <button 
//               onClick={handleResendCode}
//               className="resend-btn"
//               disabled={loading}
//             >
//               🔄 Request New Code
//             </button>
//           )}
//         </div>
        
//         <div className="troubleshoot-section">
//           <h4>Common Issues:</h4>
//           <ul>
//             <li>Check spam folder for code</li>
//             <li>Code expires in 10 minutes</li>
//             <li>Use a different email if stuck</li>
//           </ul>
//         </div>
        
//         <div className="footer-links">
//           <button 
//             onClick={handleStartOver}
//             className="link-btn"
//           >
//             ↶ Start Over with Different Email
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SignupOtp;
// src/Pages/SignupOtp.jsx (FIXED VERSION)
import React, { useState, useEffect } from 'react';
import { useSignUp } from '@clerk/clerk-react';
import { useNavigate } from 'react-router-dom';
import { storeSignUpData, clearSignUpData } from '../lib/signupStore';
import "../Styles/SignupOtp.css";

const SignupOtp = () => {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(30);
  const [verificationStatus, setVerificationStatus] = useState('');
  
  const { isLoaded, signUp } = useSignUp();
  const navigate = useNavigate();

  // Get email from sessionStorage
  const email = sessionStorage.getItem('signup_email') || '';

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  // Store sign-up data when available
  useEffect(() => {
    if (signUp && signUp.emailAddress) {
      console.log('Storing sign-up data:', {
        email: signUp.emailAddress,
        id: signUp.id,
        status: signUp.status
      });
      storeSignUpData(signUp);
    }
  }, [signUp]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      console.log('Verifying code:', code);

      if (!isLoaded || !signUp) {
        throw new Error('Authentication service not ready');
      }

      // Attempt email verification
      const verificationResult = await signUp.attemptEmailAddressVerification({
        code: code,
      });

      console.log('Verification result status:', verificationResult.status);
      setVerificationStatus(verificationResult.status);

      // Store updated sign-up data after verification
      storeSignUpData(signUp);

      if (verificationResult.status === 'complete' || verificationResult.status === 'missing_requirements') {
        console.log('Email verified successfully, navigating to credentials...');
        
        // Navigate to credentials page
        navigate('/signup-credentials');
        return;
      } else {
        throw new Error(`Unexpected status: ${verificationResult.status}`);
      }

    } catch (err) {
      console.error('Verification error details:', err);
      
      // Handle specific error cases
      if (err.errors?.[0]?.code === 'verification_verified') {
        setError('Email already verified. Redirecting...');
        setTimeout(() => {
          navigate('/signup-credentials');
        }, 1500);
      } 
      else if (err.errors?.[0]?.code === 'verification_expired') {
        setError('Code expired. Please request a new one.');
      }
      else if (err.message?.includes('already been verified')) {
        setError('Email already verified. Redirecting...');
        setTimeout(() => {
          navigate('/signup-credentials');
        }, 1500);
      }
      else {
        setError(err.errors?.[0]?.message || err.message || 'Invalid verification code.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleResendCode = async () => {
    try {
      if (!isLoaded || !signUp) {
        throw new Error('Authentication service not ready');
      }

      await signUp.prepareEmailAddressVerification({ 
        strategy: 'email_code' 
      });
      
      setResendTimer(30);
      setError('');
      setCode('');
      console.log('New verification code sent to:', email);
    } catch (err) {
      setError('Failed to resend code. Please try again.');
    }
  };

  const handleStartOver = () => {
    clearSignUpData();
    sessionStorage.removeItem('signup_email');
    navigate('/sign-up');
  };

  return (
    <div className="signup-otp-container">
      <div className="signup-otp-card">
        <div className="otp-icon">📧</div>
        
        <h1 className="title">Enter Verification Code</h1>
        <p className="subtitle">
          Code sent to: <span className="email-address">{email}</span>
        </p>
        
        {verificationStatus && (
          <div className="status-info">
            Status: <span className="status-value">{verificationStatus}</span>
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="otp-form">
          <div className="code-input-group">
            <label htmlFor="code" className="label">6-Digit Code</label>
            <input
              type="text"
              id="code"
              value={code}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, '').slice(0, 6);
                setCode(value);
              }}
              placeholder="123456"
              className="code-input"
              required
              autoFocus
              maxLength={6}
              inputMode="numeric"
            />
            <p className="input-hint">Enter the 6-digit code from your email</p>
          </div>
          
          {error && (
            <div className="error-message">
              <strong>Error:</strong> {error}
              {error.includes('already verified') && (
                <div style={{ marginTop: '10px' }}>
                  <p>Redirecting automatically...</p>
                  <button 
                    onClick={() => navigate('/signup-credentials')}
                    className="proceed-btn"
                  >
                    Proceed Now
                  </button>
                </div>
              )}
            </div>
          )}
          
          <button 
            type="submit" 
            className="verify-btn"
            disabled={loading || code.length !== 6}
          >
            {loading ? 'Verifying...' : 'Verify Email'}
          </button>
        </form>
        
        <div className="resend-section">
          {resendTimer > 0 ? (
            <p className="resend-timer">
              Resend code in {resendTimer}s
            </p>
          ) : (
            <button 
              onClick={handleResendCode}
              className="resend-btn"
              disabled={loading}
            >
              🔄 Request New Code
            </button>
          )}
        </div>
        
        <div className="troubleshoot-section">
          <h4>Common Issues:</h4>
          <ul>
            <li>Check spam folder for code</li>
            <li>Code expires in 10 minutes</li>
            <li>Use a different email if stuck</li>
          </ul>
        </div>
        
        <div className="footer-links">
          <button 
            onClick={handleStartOver}
            className="link-btn"
          >
            ↶ Start Over with Different Email
          </button>
        </div>
      </div>
    </div>
  );
};

export default SignupOtp;