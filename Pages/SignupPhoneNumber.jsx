// // // // src/Pages/SignupPhoneNumber.jsx
// // // import React, { useState } from 'react';
// // // import { useSignUp } from '@clerk/clerk-react';
// // // import { useNavigate } from 'react-router-dom';
// // // import { Phone } from 'lucide-react';
// // // //import './Styles/SignupPhoneNumber.css';
// // // import "../Styles/SignupPhoneNumber.css";

// // // const SignupPhoneNumber = () => {
// // //   const [phoneNumber, setPhoneNumber] = useState('');
// // //   const [error, setError] = useState('');
// // //   const [loading, setLoading] = useState(false);
// // //   const { signUp } = useSignUp();
// // //   const navigate = useNavigate();

// // //   const handleSubmit = async (e) => {
// // //     e.preventDefault();
// // //     setError('');
// // //     setLoading(true);

// // //     try {
// // //       // Start signup with phone number
// // //       await signUp.create({
// // //         phoneNumber: phoneNumber,
// // //       });

// // //       // Prepare phone number for verification
// // //       await signUp.preparePhoneNumberVerification();

// // //       // Navigate to OTP page with phone number
// // //       navigate('/signup-otp', { state: { phoneNumber } });
// // //     } catch (err) {
// // //       setError(err.errors?.[0]?.message || 'Something went wrong');
// // //       console.error('Signup error:', err);
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   return (
// // //     <div className="signup-phone-container">
// // //       <div className="signup-phone-card">
// // //         <div className="phone-icon">
// // //           <Phone size={48} />
// // //         </div>
        
// // //         <h1 className="title">Enter Your Phone Number</h1>
// // //         <p className="subtitle">We'll send you a one-time password (OTP) for verification</p>
        
// // //         <form onSubmit={handleSubmit} className="phone-form">
// // //           <div className="input-group">
// // //             <label htmlFor="phone" className="label">Phone Number</label>
// // //             <input
// // //               type="tel"
// // //               id="phone"
// // //               value={phoneNumber}
// // //               onChange={(e) => setPhoneNumber(e.target.value)}
// // //               placeholder="+92 300 1234567"
// // //               className="input"
// // //               required
// // //               pattern="^\+[1-9]\d{1,14}$"
// // //             />
// // //             <p className="input-hint">Format: +92XXXXXXXXXX</p>
// // //           </div>
          
// // //           {error && <div className="error-message">{error}</div>}
          
// // //           <button 
// // //             type="submit" 
// // //             className="submit-btn"
// // //             disabled={loading}
// // //           >
// // //             {loading ? 'Sending OTP...' : 'Send OTP'}
// // //           </button>
// // //         </form>
        
// // //         <div className="footer-links">
// // //           <p className="footer-text">
// // //             Already have an account?{' '}
// // //             <a href="/sign-in" className="link">Login</a>
// // //           </p>
// // //           <p className="footer-text">
// // //             By continuing, you agree to our{' '}
// // //             <a href="/terms" className="link">Terms</a> and{' '}
// // //             <a href="/privacy" className="link">Privacy Policy</a>
// // //           </p>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default SignupPhoneNumber;



// // // src/Pages/SignupPhoneNumber.jsx
// // import React, { useState } from 'react';
// // import { useSignUp } from '@clerk/clerk-react';
// // import { useNavigate } from 'react-router-dom';
// // import "../Styles/SignupPhoneNumber.css";

// // const SignupPhoneNumber = () => {
// //   const [phoneNumber, setPhoneNumber] = useState('');
// //   const [error, setError] = useState('');
// //   const [loading, setLoading] = useState(false);
  
// //   // Initialize Clerk hook
// //   const { isLoaded, signUp } = useSignUp();
// //   const navigate = useNavigate();

// //   // Debug: Check if Clerk is loaded
// //   console.log('Clerk isLoaded:', isLoaded);
// //   console.log('Current phone number:', phoneNumber);

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     setError('');
// //     setLoading(true);

// //     try {
// //       console.log('Submitting phone:', phoneNumber);
      
// //       // Validate phone number
// //       if (!phoneNumber.startsWith('+')) {
// //         throw new Error('Phone number must start with + (e.g., +923001234567)');
// //       }

// //       // Check if Clerk is loaded
// //       if (!isLoaded || !signUp) {
// //         throw new Error('Authentication service is not ready. Please refresh the page.');
// //       }

// //       // Create signup attempt with phone number
// //       const result = await signUp.create({
// //         phoneNumber: phoneNumber,
// //       });
      
// //       console.log('SignUp create result:', result);

// //       // Prepare phone number verification
// //       await signUp.preparePhoneNumberVerification();
      
// //       console.log('OTP prepared for:', phoneNumber);

// //       // Navigate to OTP page
// //       navigate('/signup-otp', { 
// //         state: { 
// //           phoneNumber: phoneNumber,
// //           signUpId: signUp.id 
// //         } 
// //       });

// //     } catch (err) {
// //       console.error('Signup error details:', err);
// //       setError(err.message || err.errors?.[0]?.message || 'Something went wrong');
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <div className="signup-phone-container">
// //       <div className="signup-phone-card">
// //         <div className="phone-icon">
// //           📱
// //         </div>
        
// //         <h1 className="title">Enter Your Phone Number</h1>
// //         <p className="subtitle">We'll send you a one-time password (OTP) for verification</p>
        
// //         <form onSubmit={handleSubmit} className="phone-form">
// //           <div className="input-group">
// //             <label htmlFor="phone" className="label">Phone Number</label>
// //             <input
// //               type="tel"
// //               id="phone"
// //               value={phoneNumber}
// //               onChange={(e) => {
// //                 console.log('Input changed:', e.target.value);
// //                 setPhoneNumber(e.target.value);
// //               }}
// //               placeholder="+92 300 1234567"
// //               className="input"
// //               required
// //               autoFocus
// //             />
// //             <p className="input-hint">Format: +923001234567</p>
// //             <p className="debug-info">You typed: {phoneNumber || '(nothing yet)'}</p>
// //           </div>
          
// //           {error && (
// //             <div className="error-message">
// //               <strong>Error:</strong> {error}
// //             </div>
// //           )}
          
// //           <button 
// //             type="submit" 
// //             className="submit-btn"
// //             disabled={loading || !phoneNumber.trim()}
// //           >
// //             {loading ? 'Sending OTP...' : 'Send OTP'}
// //           </button>
// //         </form>
        
// //         <div className="clerk-status">
// //           <p>Clerk Status: {isLoaded ? '✅ Ready' : '⏳ Loading...'}</p>
// //           {!isLoaded && <p className="status-hint">Please wait for authentication to initialize</p>}
// //         </div>
        
// //         <div className="footer-links">
// //           <p className="footer-text">
// //             Already have an account?{' '}
// //             <a href="/sign-in" className="link">Login</a>
// //           </p>
// //           <p className="footer-text">
// //             By continuing, you agree to our{' '}
// //             <a href="/terms" className="link">Terms</a> and{' '}
// //             <a href="/privacy" className="link">Privacy Policy</a>
// //           </p>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default SignupPhoneNumber;
// // src/Pages/SignupPhoneNumber.jsx (EMAIL VERSION)
// import React, { useState } from 'react';
// import { useSignUp } from '@clerk/clerk-react';
// import { useNavigate } from 'react-router-dom';
// import "../Styles/SignupPhoneNumber.css";

// const SignupPhoneNumber = () => {
//   const [email, setEmail] = useState('');
//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);
  
//   const { isLoaded, signUp } = useSignUp();
//   const navigate = useNavigate();

//   console.log('Clerk isLoaded:', isLoaded);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');
//     setLoading(true);

//     try {
//       console.log('Submitting email:', email);
      
//       // Validate email
//       if (!email.includes('@')) {
//         throw new Error('Please enter a valid email address');
//       }

//       if (!isLoaded || !signUp) {
//         throw new Error('Authentication service is not ready');
//       }

//       // Create signup with email
//       const result = await signUp.create({
//         emailAddress: email,
//       });
      
//       console.log('SignUp create result:', result);

//       // Send verification email
//       await signUp.prepareEmailAddressVerification({ strategy: 'email_code' });
      
//       console.log('Verification email sent to:', email);

//       // Navigate to OTP page
//       navigate('/signup-otp', { 
//         state: { 
//           email: email,
//           signUpId: signUp.id 
//         } 
//       });

//     } catch (err) {
//       console.error('Signup error:', err);
//       setError(err.message || err.errors?.[0]?.message || 'Something went wrong');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="signup-phone-container">
//       <div className="signup-phone-card">
//         <div className="phone-icon">
//           📧 {/* Changed from phone to email icon */}
//         </div>
        
//         <h1 className="title">Enter Your Email</h1>
//         <p className="subtitle">We'll send you a verification code to your email</p>
        
//         <form onSubmit={handleSubmit} className="phone-form">
//           <div className="input-group">
//             <label htmlFor="email" className="label">Email Address</label>
//             <input
//               type="email"
//               id="email"
//               value={email}
//               onChange={(e) => {
//                 console.log('Input changed:', e.target.value);
//                 setEmail(e.target.value);
//               }}
//               placeholder="you@example.com"
//               className="input"
//               required
//               autoFocus
//             />
//             <p className="input-hint">We'll send a verification code to this email</p>
//             <p className="debug-info">You typed: {email || '(nothing yet)'}</p>
//           </div>
          
//           {error && (
//             <div className="error-message">
//               <strong>Error:</strong> {error}
//             </div>
//           )}
          
//           <button 
//             type="submit" 
//             className="submit-btn"
//             disabled={loading || !email.trim()}
//           >
//             {loading ? 'Sending Code...' : 'Send Verification Code'}
//           </button>
//         </form>
        
//         <div className="clerk-status">
//           <p>Clerk Status: {isLoaded ? '✅ Ready' : '⏳ Loading...'}</p>
//         </div>
        
//         <div className="footer-links">
//           <p className="footer-text">
//             Already have an account?{' '}
//             <a href="/sign-in" className="link">Login</a>
//           </p>
//           <p className="footer-text">
//             By continuing, you agree to our{' '}
//             <a href="/terms" className="link">Terms</a> and{' '}
//             <a href="/privacy" className="link">Privacy Policy</a>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SignupPhoneNumber;
// src/Pages/SignupPhoneNumber.jsx (SIMPLIFIED VERSION)
import React, { useState } from 'react';
import { useSignUp } from '@clerk/clerk-react';
import { useNavigate } from 'react-router-dom';
import "../Styles/SignupPhoneNumber.css";

const SignupPhoneNumber = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { isLoaded, signUp, setActive } = useSignUp();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      console.log('Starting signup for email:', email);

      if (!isLoaded || !signUp) {
        throw new Error('Authentication service is not ready');
      }

      // Create the signup attempt
      await signUp.create({
        emailAddress: email,
      });

      console.log('SignUp created, preparing verification...');

      // Start the verification process
      await signUp.prepareEmailAddressVerification({ 
        strategy: 'email_code' 
      });

      console.log('Verification prepared, navigating...');

      // IMPORTANT: Store email in sessionStorage for the OTP page
      sessionStorage.setItem('signup_email', email);
      
      // Navigate to OTP verification page
      navigate('/signup-otp');

    } catch (err) {
      console.error('Signup error details:', err);
      setError(err.errors?.[0]?.message || err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-phone-container">
      <div className="signup-phone-card">
        <div className="phone-icon">
          📧
        </div>
        
        <h1 className="title">Enter Your Email</h1>
        <p className="subtitle">We'll send you a verification code to your email</p>
        
        <form onSubmit={handleSubmit} className="phone-form">
          <div className="input-group">
            <label htmlFor="email" className="label">Email Address</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="input"
              required
              autoFocus
            />
            <p className="input-hint">We'll send a 6-digit code to this email</p>
          </div>
          
          {error && (
            <div className="error-message">
              <strong>Error:</strong> {error}
            </div>
          )}
          
          <button 
            type="submit" 
            className="submit-btn"
            disabled={loading || !email.trim()}
          >
            {loading ? 'Sending Code...' : 'Send Verification Code'}
          </button>
        </form>
        
        <div className="clerk-status">
          <p>Clerk Status: {isLoaded ? '✅ Ready' : '⏳ Loading...'}</p>
        </div>
        
        <div className="footer-links">
          <p className="footer-text">
            Already have an account?{' '}
            <a href="/sign-in" className="link">Login</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignupPhoneNumber;