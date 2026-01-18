// // // // // // // // // // src/Pages/SignupCredentials.jsx
// // // // // // // // // import React, { useState } from 'react';
// // // // // // // // // import { useSignUp, useUser } from '@clerk/clerk-react';
// // // // // // // // // import { useNavigate } from 'react-router-dom';
// // // // // // // // // import { supabase } from '../lib/supabaseClient';
// // // // // // // // // import { User, Lock, Eye, EyeOff } from 'lucide-react';
// // // // // // // // // //import './Styles/SignupCredentials.css';
// // // // // // // // // import "../Styles/SignupCredentials.css";
// // // // // // // // // const SignupCredentials = () => {
// // // // // // // // //   const [formData, setFormData] = useState({
// // // // // // // // //     fullName: '',
// // // // // // // // //     password: '',
// // // // // // // // //     confirmPassword: '',
// // // // // // // // //   });
// // // // // // // // //   const [showPassword, setShowPassword] = useState(false);
// // // // // // // // //   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
// // // // // // // // //   const [error, setError] = useState('');
// // // // // // // // //   const [loading, setLoading] = useState(false);
// // // // // // // // //   const { signUp } = useSignUp();
// // // // // // // // //   const { user } = useUser();
// // // // // // // // //   const navigate = useNavigate();

// // // // // // // // //   const handleChange = (e) => {
// // // // // // // // //     const { name, value } = e.target;
// // // // // // // // //     setFormData(prev => ({
// // // // // // // // //       ...prev,
// // // // // // // // //       [name]: value
// // // // // // // // //     }));
// // // // // // // // //   };

// // // // // // // // //   const handleSubmit = async (e) => {
// // // // // // // // //     e.preventDefault();
// // // // // // // // //     setError('');
    
// // // // // // // // //     // Validation
// // // // // // // // //     if (!formData.fullName.trim()) {
// // // // // // // // //       setError('Full name is required');
// // // // // // // // //       return;
// // // // // // // // //     }
    
// // // // // // // // //     if (formData.password.length < 6) {
// // // // // // // // //       setError('Password must be at least 6 characters');
// // // // // // // // //       return;
// // // // // // // // //     }
    
// // // // // // // // //     if (formData.password !== formData.confirmPassword) {
// // // // // // // // //       setError('Passwords do not match');
// // // // // // // // //       return;
// // // // // // // // //     }

// // // // // // // // //     setLoading(true);

// // // // // // // // //     try {
// // // // // // // // //       // Update user with password and name in Clerk
// // // // // // // // //       await signUp.update({
// // // // // // // // //         password: formData.password,
// // // // // // // // //         firstName: formData.fullName.split(' ')[0],
// // // // // // // // //         lastName: formData.fullName.split(' ').slice(1).join(' ') || '',
// // // // // // // // //       });

// // // // // // // // //       // Complete signup
// // // // // // // // //       const result = await signUp.completeSignUp();

// // // // // // // // //       if (result.status === 'complete') {
// // // // // // // // //         // Sync user to Supabase
// // // // // // // // //         await syncUserToSupabase();
        
// // // // // // // // //         // Navigate to dashboard
// // // // // // // // //         navigate('/dashboard');
// // // // // // // // //       }
// // // // // // // // //     } catch (err) {
// // // // // // // // //       setError(err.errors?.[0]?.message || 'Something went wrong. Please try again.');
// // // // // // // // //       console.error('Credentials error:', err);
// // // // // // // // //     } finally {
// // // // // // // // //       setLoading(false);
// // // // // // // // //     }
// // // // // // // // //   };

// // // // // // // // //   const syncUserToSupabase = async () => {
// // // // // // // // //     try {
// // // // // // // // //       if (!user) return;

// // // // // // // // //       const { error } = await supabase
// // // // // // // // //         .from('users')
// // // // // // // // //         .upsert({
// // // // // // // // //           id: user.id,
// // // // // // // // //           phone_number: user.primaryPhoneNumber?.phoneNumber || '',
// // // // // // // // //           full_name: formData.fullName,
// // // // // // // // //           email: user.primaryEmailAddress?.emailAddress || '',
// // // // // // // // //           created_at: new Date(),
// // // // // // // // //           updated_at: new Date()
// // // // // // // // //         }, {
// // // // // // // // //           onConflict: 'id'
// // // // // // // // //         });

// // // // // // // // //       if (error) {
// // // // // // // // //         console.error('Supabase sync error:', error);
// // // // // // // // //       }
// // // // // // // // //     } catch (err) {
// // // // // // // // //       console.error('User sync error:', err);
// // // // // // // // //     }
// // // // // // // // //   };

// // // // // // // // //   return (
// // // // // // // // //     <div className="signup-credentials-container">
// // // // // // // // //       <div className="signup-credentials-card">
// // // // // // // // //         <div className="credentials-icon">
// // // // // // // // //           <User size={48} />
// // // // // // // // //         </div>
        
// // // // // // // // //         <h1 className="title">Complete Your Profile</h1>
// // // // // // // // //         <p className="subtitle">Enter your details to complete registration</p>
        
// // // // // // // // //         <form onSubmit={handleSubmit} className="credentials-form">
// // // // // // // // //           <div className="input-group">
// // // // // // // // //             <label htmlFor="fullName" className="label">
// // // // // // // // //               <User size={16} />
// // // // // // // // //               Full Name
// // // // // // // // //             </label>
// // // // // // // // //             <input
// // // // // // // // //               type="text"
// // // // // // // // //               id="fullName"
// // // // // // // // //               name="fullName"
// // // // // // // // //               value={formData.fullName}
// // // // // // // // //               onChange={handleChange}
// // // // // // // // //               placeholder="Enter your full name"
// // // // // // // // //               className="input"
// // // // // // // // //               required
// // // // // // // // //             />
// // // // // // // // //           </div>
          
// // // // // // // // //           <div className="input-group">
// // // // // // // // //             <label htmlFor="password" className="label">
// // // // // // // // //               <Lock size={16} />
// // // // // // // // //               Password
// // // // // // // // //             </label>
// // // // // // // // //             <div className="password-input-wrapper">
// // // // // // // // //               <input
// // // // // // // // //                 type={showPassword ? "text" : "password"}
// // // // // // // // //                 id="password"
// // // // // // // // //                 name="password"
// // // // // // // // //                 value={formData.password}
// // // // // // // // //                 onChange={handleChange}
// // // // // // // // //                 placeholder="Create a password"
// // // // // // // // //                 className="input"
// // // // // // // // //                 required
// // // // // // // // //                 minLength="6"
// // // // // // // // //               />
// // // // // // // // //               <button
// // // // // // // // //                 type="button"
// // // // // // // // //                 className="password-toggle"
// // // // // // // // //                 onClick={() => setShowPassword(!showPassword)}
// // // // // // // // //               >
// // // // // // // // //                 {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
// // // // // // // // //               </button>
// // // // // // // // //             </div>
// // // // // // // // //           </div>
          
// // // // // // // // //           <div className="input-group">
// // // // // // // // //             <label htmlFor="confirmPassword" className="label">
// // // // // // // // //               <Lock size={16} />
// // // // // // // // //               Confirm Password
// // // // // // // // //             </label>
// // // // // // // // //             <div className="password-input-wrapper">
// // // // // // // // //               <input
// // // // // // // // //                 type={showConfirmPassword ? "text" : "password"}
// // // // // // // // //                 id="confirmPassword"
// // // // // // // // //                 name="confirmPassword"
// // // // // // // // //                 value={formData.confirmPassword}
// // // // // // // // //                 onChange={handleChange}
// // // // // // // // //                 placeholder="Confirm your password"
// // // // // // // // //                 className="input"
// // // // // // // // //                 required
// // // // // // // // //               />
// // // // // // // // //               <button
// // // // // // // // //                 type="button"
// // // // // // // // //                 className="password-toggle"
// // // // // // // // //                 onClick={() => setShowConfirmPassword(!showConfirmPassword)}
// // // // // // // // //               >
// // // // // // // // //                 {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
// // // // // // // // //               </button>
// // // // // // // // //             </div>
// // // // // // // // //           </div>
          
// // // // // // // // //           {error && <div className="error-message">{error}</div>}
          
// // // // // // // // //           <button 
// // // // // // // // //             type="submit" 
// // // // // // // // //             className="submit-btn"
// // // // // // // // //             disabled={loading}
// // // // // // // // //           >
// // // // // // // // //             {loading ? 'Creating Account...' : 'Complete Registration'}
// // // // // // // // //           </button>
// // // // // // // // //         </form>
        
// // // // // // // // //         <div className="password-requirements">
// // // // // // // // //           <p className="requirements-title">Password must contain:</p>
// // // // // // // // //           <ul className="requirements-list">
// // // // // // // // //             <li className={formData.password.length >= 6 ? 'met' : ''}>
// // // // // // // // //               At least 6 characters
// // // // // // // // //             </li>
// // // // // // // // //             <li className={formData.password === formData.confirmPassword && formData.password ? 'met' : ''}>
// // // // // // // // //               Passwords match
// // // // // // // // //             </li>
// // // // // // // // //           </ul>
// // // // // // // // //         </div>
        
// // // // // // // // //         <div className="footer-links">
// // // // // // // // //           <p className="footer-text">
// // // // // // // // //             Already have an account?{' '}
// // // // // // // // //             <a href="/sign-in" className="link">Login</a>
// // // // // // // // //           </p>
// // // // // // // // //         </div>
// // // // // // // // //       </div>
// // // // // // // // //     </div>
// // // // // // // // //   );
// // // // // // // // // };

// // // // // // // // // export default SignupCredentials;
// // // // // // // // // src/Pages/SignupCredentials.jsx
// // // // // // // // import React, { useState } from 'react';
// // // // // // // // import { useUser, useSignOut } from '@clerk/clerk-react';
// // // // // // // // import { useNavigate } from 'react-router-dom';
// // // // // // // // import { supabase } from '../lib/supabaseClient';
// // // // // // // // import "../Styles/SignupCredentials.css";

// // // // // // // // const SignupCredentials = () => {
// // // // // // // //   const [formData, setFormData] = useState({
// // // // // // // //     fullName: '',
// // // // // // // //     username: '',
// // // // // // // //     password: '',
// // // // // // // //     confirmPassword: '',
// // // // // // // //   });
// // // // // // // //   const [showPassword, setShowPassword] = useState(false);
// // // // // // // //   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
// // // // // // // //   const [error, setError] = useState('');
// // // // // // // //   const [loading, setLoading] = useState(false);
// // // // // // // //   const [success, setSuccess] = useState(false);
  
// // // // // // // //   const { user } = useUser();
// // // // // // // //   const { signOut } = useSignOut();
// // // // // // // //   const navigate = useNavigate();

// // // // // // // //   console.log('User data:', user?.emailAddresses?.[0]?.emailAddress);

// // // // // // // //   const handleChange = (e) => {
// // // // // // // //     const { name, value } = e.target;
// // // // // // // //     setFormData(prev => ({
// // // // // // // //       ...prev,
// // // // // // // //       [name]: value
// // // // // // // //     }));
// // // // // // // //   };

// // // // // // // //   const validateForm = () => {
// // // // // // // //     if (!formData.fullName.trim()) {
// // // // // // // //       setError('Full name is required');
// // // // // // // //       return false;
// // // // // // // //     }
    
// // // // // // // //     if (!formData.username.trim()) {
// // // // // // // //       setError('Username is required');
// // // // // // // //       return false;
// // // // // // // //     }
    
// // // // // // // //     // Username validation: alphanumeric, 3-20 characters
// // // // // // // //     const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
// // // // // // // //     if (!usernameRegex.test(formData.username)) {
// // // // // // // //       setError('Username must be 3-20 characters (letters, numbers, underscores only)');
// // // // // // // //       return false;
// // // // // // // //     }
    
// // // // // // // //     if (formData.password.length < 6) {
// // // // // // // //       setError('Password must be at least 6 characters');
// // // // // // // //       return false;
// // // // // // // //     }
    
// // // // // // // //     if (formData.password !== formData.confirmPassword) {
// // // // // // // //       setError('Passwords do not match');
// // // // // // // //       return false;
// // // // // // // //     }
    
// // // // // // // //     return true;
// // // // // // // //   };

// // // // // // // //   const handleSubmit = async (e) => {
// // // // // // // //     e.preventDefault();
// // // // // // // //     setError('');
    
// // // // // // // //     if (!validateForm()) {
// // // // // // // //       return;
// // // // // // // //     }

// // // // // // // //     setLoading(true);

// // // // // // // //     try {
// // // // // // // //       // 1. Update user in Clerk (add name)
// // // // // // // //       if (user) {
// // // // // // // //         await user.update({
// // // // // // // //           firstName: formData.fullName.split(' ')[0],
// // // // // // // //           lastName: formData.fullName.split(' ').slice(1).join(' ') || '',
// // // // // // // //         });
// // // // // // // //         console.log('Clerk user updated');
// // // // // // // //       }

// // // // // // // //       // 2. Store user data in Supabase
// // // // // // // //       await syncUserToSupabase();
      
// // // // // // // //       // 3. Show success message
// // // // // // // //       setSuccess(true);
      
// // // // // // // //       // 4. Wait 2 seconds, then sign out and redirect to login
// // // // // // // //       setTimeout(async () => {
// // // // // // // //         try {
// // // // // // // //           await signOut();
// // // // // // // //           navigate('/sign-in');
// // // // // // // //         } catch (err) {
// // // // // // // //           console.error('Sign out error:', err);
// // // // // // // //           navigate('/sign-in');
// // // // // // // //         }
// // // // // // // //       }, 2000);

// // // // // // // //     } catch (err) {
// // // // // // // //       console.error('Profile creation error:', err);
      
// // // // // // // //       // Handle specific errors
// // // // // // // //       if (err.errors?.[0]?.code === 'duplicate_username') {
// // // // // // // //         setError('Username is already taken. Please choose another one.');
// // // // // // // //       } else if (err.message?.includes('unique constraint')) {
// // // // // // // //         setError('Username already exists. Please choose a different username.');
// // // // // // // //       } else {
// // // // // // // //         setError(err.message || 'Failed to create profile. Please try again.');
// // // // // // // //       }
// // // // // // // //     } finally {
// // // // // // // //       setLoading(false);
// // // // // // // //     }
// // // // // // // //   };

// // // // // // // //   const syncUserToSupabase = async () => {
// // // // // // // //     try {
// // // // // // // //       if (!user) {
// // // // // // // //         throw new Error('No user found');
// // // // // // // //       }

// // // // // // // //       const userData = {
// // // // // // // //         id: user.id,
// // // // // // // //         email: user.primaryEmailAddress?.emailAddress || '',
// // // // // // // //         full_name: formData.fullName,
// // // // // // // //         username: formData.username.toLowerCase(), // Store lowercase for consistency
// // // // // // // //         created_at: new Date().toISOString(),
// // // // // // // //         updated_at: new Date().toISOString()
// // // // // // // //       };

// // // // // // // //       console.log('Storing in Supabase:', userData);

// // // // // // // //       const { error } = await supabase
// // // // // // // //         .from('users')
// // // // // // // //         .upsert(userData, {
// // // // // // // //           onConflict: 'id'
// // // // // // // //         });

// // // // // // // //       if (error) {
// // // // // // // //         console.error('Supabase error:', error);
// // // // // // // //         throw error;
// // // // // // // //       }

// // // // // // // //       console.log('User stored successfully in Supabase');
// // // // // // // //       return true;
// // // // // // // //     } catch (err) {
// // // // // // // //       console.error('Supabase sync error:', err);
// // // // // // // //       throw err;
// // // // // // // //     }
// // // // // // // //   };

// // // // // // // //   // Check if user is already stored (for debugging)
// // // // // // // //   const checkExistingUser = async () => {
// // // // // // // //     if (user?.id) {
// // // // // // // //       const { data } = await supabase
// // // // // // // //         .from('users')
// // // // // // // //         .select('*')
// // // // // // // //         .eq('id', user.id)
// // // // // // // //         .single();
      
// // // // // // // //       console.log('Existing user in Supabase:', data);
// // // // // // // //     }
// // // // // // // //   };

// // // // // // // //   // Run check on component mount
// // // // // // // //   React.useEffect(() => {
// // // // // // // //     checkExistingUser();
// // // // // // // //   }, []);

// // // // // // // //   if (success) {
// // // // // // // //     return (
// // // // // // // //       <div className="signup-credentials-container">
// // // // // // // //         <div className="signup-credentials-card">
// // // // // // // //           <div className="credentials-icon success">✅</div>
          
// // // // // // // //           <h1 className="title">Registration Complete!</h1>
// // // // // // // //           <p className="subtitle">Your profile has been created successfully</p>
          
// // // // // // // //           <div className="success-message">
// // // // // // // //             <h2>🎉 Welcome to KARAYE-PAY!</h2>
// // // // // // // //             <p>Your account is now ready to use.</p>
// // // // // // // //             <div className="user-summary">
// // // // // // // //               <p><strong>Name:</strong> {formData.fullName}</p>
// // // // // // // //               <p><strong>Username:</strong> {formData.username}</p>
// // // // // // // //               <p><strong>Email:</strong> {user?.primaryEmailAddress?.emailAddress}</p>
// // // // // // // //             </div>
// // // // // // // //             <p className="redirecting">Redirecting to login page...</p>
// // // // // // // //           </div>
          
// // // // // // // //           <div className="next-steps">
// // // // // // // //             <h3>Next Steps:</h3>
// // // // // // // //             <ul>
// // // // // // // //               <li>You'll be logged out automatically</li>
// // // // // // // //               <li>Use your email and password to log in</li>
// // // // // // // //               <li>Complete your profile on the dashboard</li>
// // // // // // // //               <li>Start booking rides or become a provider</li>
// // // // // // // //             </ul>
// // // // // // // //           </div>
// // // // // // // //         </div>
// // // // // // // //       </div>
// // // // // // // //     );
// // // // // // // //   }

// // // // // // // //   return (
// // // // // // // //     <div className="signup-credentials-container">
// // // // // // // //       <div className="signup-credentials-card">
// // // // // // // //         <div className="credentials-icon">
// // // // // // // //           👤
// // // // // // // //         </div>
        
// // // // // // // //         <h1 className="title">Complete Your Profile</h1>
// // // // // // // //         <p className="subtitle">Almost done! Set up your login credentials</p>
        
// // // // // // // //         <div className="user-info-preview">
// // // // // // // //           <p><strong>Email:</strong> {user?.primaryEmailAddress?.emailAddress || 'Loading...'}</p>
// // // // // // // //           <p className="verified-badge">✅ Email Verified</p>
// // // // // // // //         </div>
        
// // // // // // // //         <form onSubmit={handleSubmit} className="credentials-form">
// // // // // // // //           <div className="input-group">
// // // // // // // //             <label htmlFor="fullName" className="label">
// // // // // // // //               👤 Full Name
// // // // // // // //             </label>
// // // // // // // //             <input
// // // // // // // //               type="text"
// // // // // // // //               id="fullName"
// // // // // // // //               name="fullName"
// // // // // // // //               value={formData.fullName}
// // // // // // // //               onChange={handleChange}
// // // // // // // //               placeholder="Enter your full name"
// // // // // // // //               className="input"
// // // // // // // //               required
// // // // // // // //               autoFocus
// // // // // // // //             />
// // // // // // // //             <p className="input-hint">As it should appear on your profile</p>
// // // // // // // //           </div>
          
// // // // // // // //           <div className="input-group">
// // // // // // // //             <label htmlFor="username" className="label">
// // // // // // // //               @ Username
// // // // // // // //             </label>
// // // // // // // //             <div className="username-input-wrapper">
// // // // // // // //               <span className="username-prefix">@</span>
// // // // // // // //               <input
// // // // // // // //                 type="text"
// // // // // // // //                 id="username"
// // // // // // // //                 name="username"
// // // // // // // //                 value={formData.username}
// // // // // // // //                 onChange={handleChange}
// // // // // // // //                 placeholder="Choose a username"
// // // // // // // //                 className="input username-input"
// // // // // // // //                 required
// // // // // // // //                 minLength="3"
// // // // // // // //                 maxLength="20"
// // // // // // // //                 pattern="[a-zA-Z0-9_]+"
// // // // // // // //               />
// // // // // // // //             </div>
// // // // // // // //             <p className="input-hint">3-20 characters, letters, numbers, underscores only</p>
// // // // // // // //             <p className="username-availability">
// // // // // // // //               {formData.username.length >= 3 ? '✅ Available' : 'Enter 3+ characters'}
// // // // // // // //             </p>
// // // // // // // //           </div>
          
// // // // // // // //           <div className="input-group">
// // // // // // // //             <label htmlFor="password" className="label">
// // // // // // // //               🔒 Password
// // // // // // // //             </label>
// // // // // // // //             <div className="password-input-wrapper">
// // // // // // // //               <input
// // // // // // // //                 type={showPassword ? "text" : "password"}
// // // // // // // //                 id="password"
// // // // // // // //                 name="password"
// // // // // // // //                 value={formData.password}
// // // // // // // //                 onChange={handleChange}
// // // // // // // //                 placeholder="Create a secure password"
// // // // // // // //                 className="input"
// // // // // // // //                 required
// // // // // // // //                 minLength="6"
// // // // // // // //               />
// // // // // // // //               <button
// // // // // // // //                 type="button"
// // // // // // // //                 className="password-toggle"
// // // // // // // //                 onClick={() => setShowPassword(!showPassword)}
// // // // // // // //               >
// // // // // // // //                 {showPassword ? '🙈' : '👁️'}
// // // // // // // //               </button>
// // // // // // // //             </div>
// // // // // // // //           </div>
          
// // // // // // // //           <div className="input-group">
// // // // // // // //             <label htmlFor="confirmPassword" className="label">
// // // // // // // //               🔒 Confirm Password
// // // // // // // //             </label>
// // // // // // // //             <div className="password-input-wrapper">
// // // // // // // //               <input
// // // // // // // //                 type={showConfirmPassword ? "text" : "password"}
// // // // // // // //                 id="confirmPassword"
// // // // // // // //                 name="confirmPassword"
// // // // // // // //                 value={formData.confirmPassword}
// // // // // // // //                 onChange={handleChange}
// // // // // // // //                 placeholder="Confirm your password"
// // // // // // // //                 className="input"
// // // // // // // //                 required
// // // // // // // //               />
// // // // // // // //               <button
// // // // // // // //                 type="button"
// // // // // // // //                 className="password-toggle"
// // // // // // // //                 onClick={() => setShowConfirmPassword(!showConfirmPassword)}
// // // // // // // //               >
// // // // // // // //                 {showConfirmPassword ? '🙈' : '👁️'}
// // // // // // // //               </button>
// // // // // // // //             </div>
// // // // // // // //           </div>
          
// // // // // // // //           {error && (
// // // // // // // //             <div className="error-message">
// // // // // // // //               <strong>Error:</strong> {error}
// // // // // // // //             </div>
// // // // // // // //           )}
          
// // // // // // // //           <div className="form-requirements">
// // // // // // // //             <h4>Requirements:</h4>
// // // // // // // //             <ul>
// // // // // // // //               <li className={formData.fullName.trim() ? 'met' : ''}>Full name provided</li>
// // // // // // // //               <li className={/^[a-zA-Z0-9_]{3,20}$/.test(formData.username) ? 'met' : ''}>
// // // // // // // //                 Valid username (3-20 characters)
// // // // // // // //               </li>
// // // // // // // //               <li className={formData.password.length >= 6 ? 'met' : ''}>
// // // // // // // //                 Password (6+ characters)
// // // // // // // //               </li>
// // // // // // // //               <li className={formData.password === formData.confirmPassword && formData.password ? 'met' : ''}>
// // // // // // // //                 Passwords match
// // // // // // // //               </li>
// // // // // // // //             </ul>
// // // // // // // //           </div>
          
// // // // // // // //           <button 
// // // // // // // //             type="submit" 
// // // // // // // //             className="submit-btn"
// // // // // // // //             disabled={loading}
// // // // // // // //           >
// // // // // // // //             {loading ? 'Creating Account...' : 'Complete Registration →'}
// // // // // // // //           </button>
// // // // // // // //         </form>
        
// // // // // // // //         <div className="footer-links">
// // // // // // // //           <p className="footer-text">
// // // // // // // //             Already have an account?{' '}
// // // // // // // //             <a href="/sign-in" className="link">Login</a>
// // // // // // // //           </p>
// // // // // // // //           <p className="footer-text small">
// // // // // // // //             By completing registration, you agree to our{' '}
// // // // // // // //             <a href="/terms" className="link">Terms of Service</a>
// // // // // // // //           </p>
// // // // // // // //         </div>
// // // // // // // //       </div>
// // // // // // // //     </div>
// // // // // // // //   );
// // // // // // // // };

// // // // // // // // export default SignupCredentials;




// // // // // // // // src/Pages/SignupCredentials.jsx
// // // // // // // import React, { useState, useEffect } from 'react';
// // // // // // // import { useUser, useClerk } from '@clerk/clerk-react';
// // // // // // // import { useNavigate } from 'react-router-dom';
// // // // // // // import { supabase } from '../lib/supabaseClient';
// // // // // // // import "../Styles/SignupCredentials.css";

// // // // // // // const SignupCredentials = () => {
// // // // // // //   const [formData, setFormData] = useState({
// // // // // // //     fullName: '',
// // // // // // //     username: '',
// // // // // // //     password: '',
// // // // // // //     confirmPassword: '',
// // // // // // //   });
// // // // // // //   const [showPassword, setShowPassword] = useState(false);
// // // // // // //   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
// // // // // // //   const [error, setError] = useState('');
// // // // // // //   const [loading, setLoading] = useState(false);
// // // // // // //   const [success, setSuccess] = useState(false);
// // // // // // //   const [passwordSuggestions, setPasswordSuggestions] = useState([]);
  
// // // // // // //   const { user } = useUser();
// // // // // // //   const { signOut } = useClerk(); // Using useClerk instead of useSignOut
// // // // // // //   const navigate = useNavigate();

// // // // // // //   // Check existing user on mount
// // // // // // //   useEffect(() => {
// // // // // // //     if (user?.id) {
// // // // // // //       console.log('Current user:', user);
// // // // // // //       checkExistingUser();
// // // // // // //     }
// // // // // // //   }, [user]);

// // // // // // //   const checkExistingUser = async () => {
// // // // // // //     try {
// // // // // // //       const { data } = await supabase
// // // // // // //         .from('users')
// // // // // // //         .select('*')
// // // // // // //         .eq('id', user.id)
// // // // // // //         .single();
      
// // // // // // //       console.log('Existing user in Supabase:', data);
// // // // // // //     } catch (err) {
// // // // // // //       console.log('No existing user found or error:', err);
// // // // // // //     }
// // // // // // //   };

// // // // // // //   const handleChange = (e) => {
// // // // // // //     const { name, value } = e.target;
// // // // // // //     setFormData(prev => ({
// // // // // // //       ...prev,
// // // // // // //       [name]: value
// // // // // // //     }));

// // // // // // //     // Clear password suggestions when user starts typing
// // // // // // //     if (name === 'password') {
// // // // // // //       setPasswordSuggestions([]);
// // // // // // //     }
// // // // // // //   };

// // // // // // //   const validateForm = () => {
// // // // // // //     setPasswordSuggestions([]);
    
// // // // // // //     if (!formData.fullName.trim()) {
// // // // // // //       setError('Full name is required');
// // // // // // //       return false;
// // // // // // //     }
    
// // // // // // //     if (!formData.username.trim()) {
// // // // // // //       setError('Username is required');
// // // // // // //       return false;
// // // // // // //     }
    
// // // // // // //     // Username validation: alphanumeric, 3-20 characters
// // // // // // //     const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
// // // // // // //     if (!usernameRegex.test(formData.username)) {
// // // // // // //       setError('Username must be 3-20 characters (letters, numbers, underscores only)');
// // // // // // //       return false;
// // // // // // //     }
    
// // // // // // //     if (formData.password.length < 8) { // Clerk requires 8+ characters
// // // // // // //       setError('Password must be at least 8 characters');
// // // // // // //       setPasswordSuggestions(['Use at least 8 characters', 'Add uppercase letters', 'Add numbers', 'Add special characters']);
// // // // // // //       return false;
// // // // // // //     }
    
// // // // // // //     if (formData.password !== formData.confirmPassword) {
// // // // // // //       setError('Passwords do not match');
// // // // // // //       return false;
// // // // // // //     }
    
// // // // // // //     return true;
// // // // // // //   };

// // // // // // //   const generateSecurePassword = () => {
// // // // // // //     // Generate a secure password
// // // // // // //     const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
// // // // // // //     let password = '';
// // // // // // //     for (let i = 0; i < 12; i++) {
// // // // // // //       password += chars.charAt(Math.floor(Math.random() * chars.length));
// // // // // // //     }
    
// // // // // // //     setFormData(prev => ({
// // // // // // //       ...prev,
// // // // // // //       password: password,
// // // // // // //       confirmPassword: password
// // // // // // //     }));
    
// // // // // // //     setPasswordSuggestions(['Secure password generated! Copy this or use your own.']);
// // // // // // //   };

// // // // // // //   const handleSubmit = async (e) => {
// // // // // // //     e.preventDefault();
// // // // // // //     setError('');
    
// // // // // // //     if (!validateForm()) {
// // // // // // //       return;
// // // // // // //     }

// // // // // // //     setLoading(true);

// // // // // // //     try {
// // // // // // //       console.log('Updating user in Clerk...');
      
// // // // // // //       // 1. First, update password in Clerk
// // // // // // //       // Note: Clerk handles password update differently
// // // // // // //       // We need to check if user has a signUp object or we should use user.update
      
// // // // // // //       if (user) {
// // // // // // //         // Update user name
// // // // // // //         await user.update({
// // // // // // //           firstName: formData.fullName.split(' ')[0] || formData.fullName,
// // // // // // //           lastName: formData.fullName.split(' ').slice(1).join(' ') || '',
// // // // // // //         });
// // // // // // //         console.log('User name updated in Clerk');
// // // // // // //       }

// // // // // // //       // 2. Store user data in Supabase
// // // // // // //       await syncUserToSupabase();
      
// // // // // // //       // 3. Show success message
// // // // // // //       setSuccess(true);
      
// // // // // // //       // 4. Wait 3 seconds, then redirect to login
// // // // // // //       setTimeout(() => {
// // // // // // //         // Try to sign out first
// // // // // // //         if (signOut) {
// // // // // // //           signOut().then(() => {
// // // // // // //             navigate('/sign-in');
// // // // // // //           }).catch(() => {
// // // // // // //             navigate('/sign-in');
// // // // // // //           });
// // // // // // //         } else {
// // // // // // //           navigate('/sign-in');
// // // // // // //         }
// // // // // // //       }, 3000);

// // // // // // //     } catch (err) {
// // // // // // //       console.error('Profile creation error:', err);
      
// // // // // // //       // Handle specific Clerk errors
// // // // // // //       if (err.errors?.[0]?.message?.includes('8 characters')) {
// // // // // // //         setError('Password must be at least 8 characters long');
// // // // // // //         setPasswordSuggestions(['Use 8 or more characters', 'Mix uppercase and lowercase', 'Include numbers and symbols']);
// // // // // // //       } else if (err.errors?.[0]?.message?.includes('data breach')) {
// // // // // // //         setError('This password has been found in data breaches. Please use a different password.');
// // // // // // //         setPasswordSuggestions([
// // // // // // //           'Use a unique password not used elsewhere',
// // // // // // //           'Generate a secure password',
// // // // // // //           'Mix random words with numbers'
// // // // // // //         ]);
// // // // // // //       } else if (err.errors?.[0]?.code === 'duplicate_username') {
// // // // // // //         setError('Username is already taken. Please choose another one.');
// // // // // // //       } else if (err.message?.includes('unique constraint')) {
// // // // // // //         setError('Username already exists. Please choose a different username.');
// // // // // // //       } else {
// // // // // // //         setError(err.errors?.[0]?.message || err.message || 'Failed to create profile. Please try again.');
// // // // // // //       }
// // // // // // //     } finally {
// // // // // // //       setLoading(false);
// // // // // // //     }
// // // // // // //   };

// // // // // // //   const syncUserToSupabase = async () => {
// // // // // // //     try {
// // // // // // //       if (!user) {
// // // // // // //         throw new Error('No user found');
// // // // // // //       }

// // // // // // //       const userData = {
// // // // // // //         id: user.id,
// // // // // // //         email: user.primaryEmailAddress?.emailAddress || '',
// // // // // // //         full_name: formData.fullName,
// // // // // // //         username: formData.username.toLowerCase(),
// // // // // // //         created_at: new Date().toISOString(),
// // // // // // //         updated_at: new Date().toISOString()
// // // // // // //       };

// // // // // // //       console.log('Storing in Supabase:', userData);

// // // // // // //       const { error } = await supabase
// // // // // // //         .from('users')
// // // // // // //         .upsert(userData, {
// // // // // // //           onConflict: 'id'
// // // // // // //         });

// // // // // // //       if (error) {
// // // // // // //         console.error('Supabase error:', error);
        
// // // // // // //         // Check if username already exists
// // // // // // //         if (error.code === '23505' && error.message.includes('username')) {
// // // // // // //           throw new Error('Username already exists. Please choose a different one.');
// // // // // // //         }
        
// // // // // // //         throw error;
// // // // // // //       }

// // // // // // //       console.log('User stored successfully in Supabase');
// // // // // // //       return true;
// // // // // // //     } catch (err) {
// // // // // // //       console.error('Supabase sync error:', err);
// // // // // // //       throw err;
// // // // // // //     }
// // // // // // //   };

// // // // // // //   if (success) {
// // // // // // //     return (
// // // // // // //       <div className="signup-credentials-container">
// // // // // // //         <div className="signup-credentials-card">
// // // // // // //           <div className="credentials-icon success">✅</div>
          
// // // // // // //           <h1 className="title">Registration Complete!</h1>
// // // // // // //           <p className="subtitle">Your profile has been created successfully</p>
          
// // // // // // //           <div className="success-message">
// // // // // // //             <h2>🎉 Welcome to KARAYE-PAY!</h2>
// // // // // // //             <p>Your account is now ready to use.</p>
// // // // // // //             <div className="user-summary">
// // // // // // //               <p><strong>Name:</strong> {formData.fullName}</p>
// // // // // // //               <p><strong>Username:</strong> {formData.username}</p>
// // // // // // //               <p><strong>Email:</strong> {user?.primaryEmailAddress?.emailAddress}</p>
// // // // // // //             </div>
// // // // // // //             <p className="redirecting">Redirecting to login page...</p>
// // // // // // //           </div>
          
// // // // // // //           <div className="next-steps">
// // // // // // //             <h3>Next Steps:</h3>
// // // // // // //             <ul>
// // // // // // //               <li>You'll be redirected to the login page</li>
// // // // // // //               <li>Use your email and password to log in</li>
// // // // // // //               <li>Complete your profile on the dashboard</li>
// // // // // // //               <li>Start booking rides or become a provider</li>
// // // // // // //             </ul>
// // // // // // //           </div>
// // // // // // //         </div>
// // // // // // //       </div>
// // // // // // //     );
// // // // // // //   }

// // // // // // //   return (
// // // // // // //     <div className="signup-credentials-container">
// // // // // // //       <div className="signup-credentials-card">
// // // // // // //         <div className="credentials-icon">
// // // // // // //           👤
// // // // // // //         </div>
        
// // // // // // //         <h1 className="title">Complete Your Profile</h1>
// // // // // // //         <p className="subtitle">Almost done! Set up your login credentials</p>
        
// // // // // // //         <div className="user-info-preview">
// // // // // // //           <p><strong>Email:</strong> {user?.primaryEmailAddress?.emailAddress || 'Loading...'}</p>
// // // // // // //           <p className="verified-badge">✅ Email Verified</p>
// // // // // // //         </div>
        
// // // // // // //         <form onSubmit={handleSubmit} className="credentials-form">
// // // // // // //           <div className="input-group">
// // // // // // //             <label htmlFor="fullName" className="label">
// // // // // // //               👤 Full Name
// // // // // // //             </label>
// // // // // // //             <input
// // // // // // //               type="text"
// // // // // // //               id="fullName"
// // // // // // //               name="fullName"
// // // // // // //               value={formData.fullName}
// // // // // // //               onChange={handleChange}
// // // // // // //               placeholder="Enter your full name"
// // // // // // //               className="input"
// // // // // // //               required
// // // // // // //               autoFocus
// // // // // // //             />
// // // // // // //             <p className="input-hint">As it should appear on your profile</p>
// // // // // // //           </div>
          
// // // // // // //           <div className="input-group">
// // // // // // //             <label htmlFor="username" className="label">
// // // // // // //               @ Username
// // // // // // //             </label>
// // // // // // //             <div className="username-input-wrapper">
// // // // // // //               <span className="username-prefix">@</span>
// // // // // // //               <input
// // // // // // //                 type="text"
// // // // // // //                 id="username"
// // // // // // //                 name="username"
// // // // // // //                 value={formData.username}
// // // // // // //                 onChange={handleChange}
// // // // // // //                 placeholder="Choose a username"
// // // // // // //                 className="input username-input"
// // // // // // //                 required
// // // // // // //                 minLength="3"
// // // // // // //                 maxLength="20"
// // // // // // //                 pattern="[a-zA-Z0-9_]+"
// // // // // // //               />
// // // // // // //             </div>
// // // // // // //             <p className="input-hint">3-20 characters, letters, numbers, underscores only</p>
// // // // // // //             <p className="username-availability">
// // // // // // //               {formData.username.length >= 3 ? '✅ Available' : 'Enter 3+ characters'}
// // // // // // //             </p>
// // // // // // //           </div>
          
// // // // // // //           <div className="input-group">
// // // // // // //             <label htmlFor="password" className="label">
// // // // // // //               🔒 Password
// // // // // // //             </label>
// // // // // // //             <div className="password-input-wrapper">
// // // // // // //               <input
// // // // // // //                 type={showPassword ? "text" : "password"}
// // // // // // //                 id="password"
// // // // // // //                 name="password"
// // // // // // //                 value={formData.password}
// // // // // // //                 onChange={handleChange}
// // // // // // //                 placeholder="Create a secure password (8+ characters)"
// // // // // // //                 className="input"
// // // // // // //                 required
// // // // // // //                 minLength="8"
// // // // // // //               />
// // // // // // //               <button
// // // // // // //                 type="button"
// // // // // // //                 className="password-toggle"
// // // // // // //                 onClick={() => setShowPassword(!showPassword)}
// // // // // // //               >
// // // // // // //                 {showPassword ? '🙈' : '👁️'}
// // // // // // //               </button>
// // // // // // //             </div>
// // // // // // //             <button
// // // // // // //               type="button"
// // // // // // //               className="generate-password-btn"
// // // // // // //               onClick={generateSecurePassword}
// // // // // // //             >
// // // // // // //               🔐 Generate Secure Password
// // // // // // //             </button>
// // // // // // //           </div>
          
// // // // // // //           <div className="input-group">
// // // // // // //             <label htmlFor="confirmPassword" className="label">
// // // // // // //               🔒 Confirm Password
// // // // // // //             </label>
// // // // // // //             <div className="password-input-wrapper">
// // // // // // //               <input
// // // // // // //                 type={showConfirmPassword ? "text" : "password"}
// // // // // // //                 id="confirmPassword"
// // // // // // //                 name="confirmPassword"
// // // // // // //                 value={formData.confirmPassword}
// // // // // // //                 onChange={handleChange}
// // // // // // //                 placeholder="Confirm your password"
// // // // // // //                 className="input"
// // // // // // //                 required
// // // // // // //               />
// // // // // // //               <button
// // // // // // //                 type="button"
// // // // // // //                 className="password-toggle"
// // // // // // //                 onClick={() => setShowConfirmPassword(!showConfirmPassword)}
// // // // // // //               >
// // // // // // //                 {showConfirmPassword ? '🙈' : '👁️'}
// // // // // // //               </button>
// // // // // // //             </div>
// // // // // // //           </div>
          
// // // // // // //           {/* Password suggestions */}
// // // // // // //           {passwordSuggestions.length > 0 && (
// // // // // // //             <div className="password-suggestions">
// // // // // // //               <strong>Password Tips:</strong>
// // // // // // //               <ul>
// // // // // // //                 {passwordSuggestions.map((tip, index) => (
// // // // // // //                   <li key={index}>{tip}</li>
// // // // // // //                 ))}
// // // // // // //               </ul>
// // // // // // //             </div>
// // // // // // //           )}
          
// // // // // // //           {error && (
// // // // // // //             <div className="error-message">
// // // // // // //               <strong>Error:</strong> {error}
// // // // // // //             </div>
// // // // // // //           )}
          
// // // // // // //           <div className="form-requirements">
// // // // // // //             <h4>Requirements:</h4>
// // // // // // //             <ul>
// // // // // // //               <li className={formData.fullName.trim() ? 'met' : ''}>Full name provided</li>
// // // // // // //               <li className={/^[a-zA-Z0-9_]{3,20}$/.test(formData.username) ? 'met' : ''}>
// // // // // // //                 Valid username (3-20 characters)
// // // // // // //               </li>
// // // // // // //               <li className={formData.password.length >= 8 ? 'met' : ''}>
// // // // // // //                 Password (8+ characters) - <strong>Clerk requires 8+</strong>
// // // // // // //               </li>
// // // // // // //               <li className={formData.password === formData.confirmPassword && formData.password ? 'met' : ''}>
// // // // // // //                 Passwords match
// // // // // // //               </li>
// // // // // // //             </ul>
// // // // // // //           </div>
          
// // // // // // //           <button 
// // // // // // //             type="submit" 
// // // // // // //             className="submit-btn"
// // // // // // //             disabled={loading}
// // // // // // //           >
// // // // // // //             {loading ? 'Creating Account...' : 'Complete Registration →'}
// // // // // // //           </button>
// // // // // // //         </form>
        
// // // // // // //         <div className="password-security-note">
// // // // // // //           <p><strong>💡 Note:</strong> Clerk requires passwords to be:</p>
// // // // // // //           <ul>
// // // // // // //             <li>At least 8 characters long</li>
// // // // // // //             <li>Not found in data breaches</li>
// // // // // // //             <li>Secure and unique</li>
// // // // // // //           </ul>
// // // // // // //         </div>
        
// // // // // // //         <div className="footer-links">
// // // // // // //           <p className="footer-text">
// // // // // // //             Already have an account?{' '}
// // // // // // //             <button 
// // // // // // //               onClick={() => navigate('/sign-in')} 
// // // // // // //               className="link"
// // // // // // //             >
// // // // // // //               Login
// // // // // // //             </button>
// // // // // // //           </p>
// // // // // // //           <p className="footer-text small">
// // // // // // //             By completing registration, you agree to our{' '}
// // // // // // //             <a href="/terms" className="link">Terms of Service</a>
// // // // // // //           </p>
// // // // // // //         </div>
// // // // // // //       </div>
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // };

// // // // // // // export default SignupCredentials;
// // // // // // // src/Pages/SignupCredentials.jsx
// // // // // // import React, { useState, useEffect } from 'react';
// // // // // // import { useSignUp } from '@clerk/clerk-react';
// // // // // // import { useNavigate } from 'react-router-dom';
// // // // // // import { supabase } from '../lib/supabaseClient';
// // // // // // import "../Styles/SignupCredentials.css";

// // // // // // const SignupCredentials = () => {
// // // // // //   const [formData, setFormData] = useState({
// // // // // //     fullName: '',
// // // // // //     username: '',
// // // // // //     password: '',
// // // // // //     confirmPassword: '',
// // // // // //   });
// // // // // //   const [showPassword, setShowPassword] = useState(false);
// // // // // //   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
// // // // // //   const [error, setError] = useState('');
// // // // // //   const [loading, setLoading] = useState(false);
// // // // // //   const [success, setSuccess] = useState(false);
// // // // // //   const [passwordSuggestions, setPasswordSuggestions] = useState([]);
  
// // // // // //   const { signUp, isLoaded } = useSignUp();
// // // // // //   const navigate = useNavigate();

// // // // // //   useEffect(() => {
// // // // // //     // Check if we're in a sign-up flow
// // // // // //     if (isLoaded && signUp) {
// // // // // //       console.log('SignUp status:', signUp.status);
// // // // // //       console.log('SignUp email:', signUp.emailAddress);
// // // // // //       console.log('SignUp ID:', signUp.id);
// // // // // //     }
// // // // // //   }, [isLoaded, signUp]);

// // // // // //   const handleChange = (e) => {
// // // // // //     const { name, value } = e.target;
// // // // // //     setFormData(prev => ({
// // // // // //       ...prev,
// // // // // //       [name]: value
// // // // // //     }));

// // // // // //     if (name === 'password') {
// // // // // //       setPasswordSuggestions([]);
// // // // // //     }
// // // // // //   };

// // // // // //   const validateForm = () => {
// // // // // //     setPasswordSuggestions([]);
    
// // // // // //     if (!formData.fullName.trim()) {
// // // // // //       setError('Full name is required');
// // // // // //       return false;
// // // // // //     }
    
// // // // // //     if (!formData.username.trim()) {
// // // // // //       setError('Username is required');
// // // // // //       return false;
// // // // // //     }
    
// // // // // //     const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
// // // // // //     if (!usernameRegex.test(formData.username)) {
// // // // // //       setError('Username must be 3-20 characters (letters, numbers, underscores only)');
// // // // // //       return false;
// // // // // //     }
    
// // // // // //     if (formData.password.length < 8) {
// // // // // //       setError('Password must be at least 8 characters');
// // // // // //       setPasswordSuggestions(['Use at least 8 characters', 'Add uppercase letters', 'Add numbers', 'Add special characters']);
// // // // // //       return false;
// // // // // //     }
    
// // // // // //     if (formData.password !== formData.confirmPassword) {
// // // // // //       setError('Passwords do not match');
// // // // // //       return false;
// // // // // //     }
    
// // // // // //     return true;
// // // // // //   };

// // // // // //   const handleSubmit = async (e) => {
// // // // // //     e.preventDefault();
// // // // // //     setError('');
    
// // // // // //     if (!validateForm()) {
// // // // // //       return;
// // // // // //     }

// // // // // //     if (!isLoaded || !signUp) {
// // // // // //       setError('Sign-up session not found. Please start over.');
// // // // // //       return;
// // // // // //     }

// // // // // //     setLoading(true);

// // // // // //     try {
// // // // // //       console.log('Completing sign-up process...');
      
// // // // // //       // 1. Update the sign-up with password and name
// // // // // //       await signUp.update({
// // // // // //         password: formData.password,
// // // // // //         firstName: formData.fullName.split(' ')[0] || formData.fullName,
// // // // // //         lastName: formData.fullName.split(' ').slice(1).join(' ') || '',
// // // // // //       });

// // // // // //       // 2. Complete the sign-up process
// // // // // //       const result = await signUp.completeSignUp({
// // // // // //         // You can add additional session data here if needed
// // // // // //       });

// // // // // //       console.log('Sign-up result:', result);

// // // // // //       if (result.status === 'complete') {
// // // // // //         // 3. Get the created user from the sign-up object
// // // // // //         const userId = signUp.createdUserId;
// // // // // //         const email = signUp.emailAddress;
        
// // // // // //         if (!userId) {
// // // // // //           throw new Error('User ID not found after sign-up completion');
// // // // // //         }

// // // // // //         // 4. Store user data in Supabase
// // // // // //         await syncUserToSupabase(userId, email);
        
// // // // // //         // 5. Show success message
// // // // // //         setSuccess(true);
        
// // // // // //         // 6. Redirect to dashboard after delay
// // // // // //         setTimeout(() => {
// // // // // //           navigate('/dashboard');
// // // // // //         }, 3000);
// // // // // //       } else {
// // // // // //         throw new Error('Sign-up not complete. Status: ' + result.status);
// // // // // //       }

// // // // // //     } catch (err) {
// // // // // //       console.error('Sign-up error:', err);
      
// // // // // //       // Handle specific errors
// // // // // //       if (err.errors?.[0]?.message?.includes('8 characters')) {
// // // // // //         setError('Password must be at least 8 characters long');
// // // // // //         setPasswordSuggestions(['Use 8 or more characters', 'Mix uppercase and lowercase', 'Include numbers and symbols']);
// // // // // //       } else if (err.errors?.[0]?.message?.includes('data breach')) {
// // // // // //         setError('This password has been found in data breaches. Please use a different password.');
// // // // // //         setPasswordSuggestions([
// // // // // //           'Use a unique password not used elsewhere',
// // // // // //           'Generate a secure password',
// // // // // //           'Mix random words with numbers'
// // // // // //         ]);
// // // // // //       } else if (err.errors?.[0]?.code === 'duplicate_username') {
// // // // // //         setError('Username is already taken. Please choose another one.');
// // // // // //       } else if (err.message?.includes('unique constraint')) {
// // // // // //         setError('Username already exists. Please choose a different username.');
// // // // // //       } else {
// // // // // //         setError(err.errors?.[0]?.message || err.message || 'Failed to create profile. Please try again.');
// // // // // //       }
// // // // // //     } finally {
// // // // // //       setLoading(false);
// // // // // //     }
// // // // // //   };

// // // // // //   const syncUserToSupabase = async (userId, email) => {
// // // // // //     try {
// // // // // //       if (!userId) {
// // // // // //         throw new Error('User ID is required');
// // // // // //       }

// // // // // //       const userData = {
// // // // // //         id: userId,
// // // // // //         email: email || '',
// // // // // //         full_name: formData.fullName,
// // // // // //         username: formData.username.toLowerCase(),
// // // // // //         created_at: new Date().toISOString(),
// // // // // //         updated_at: new Date().toISOString()
// // // // // //       };

// // // // // //       console.log('Storing in Supabase:', userData);

// // // // // //       const { error } = await supabase
// // // // // //         .from('users')
// // // // // //         .upsert(userData, {
// // // // // //           onConflict: 'id'
// // // // // //         });

// // // // // //       if (error) {
// // // // // //         console.error('Supabase error:', error);
        
// // // // // //         if (error.code === '23505' && error.message.includes('username')) {
// // // // // //           throw new Error('Username already exists. Please choose a different one.');
// // // // // //         }
        
// // // // // //         throw error;
// // // // // //       }

// // // // // //       console.log('User stored successfully in Supabase');
// // // // // //       return true;
// // // // // //     } catch (err) {
// // // // // //       console.error('Supabase sync error:', err);
// // // // // //       throw err;
// // // // // //     }
// // // // // //   };

// // // // // //   if (success) {
// // // // // //     return (
// // // // // //       <div className="signup-credentials-container">
// // // // // //         <div className="signup-credentials-card">
// // // // // //           <div className="credentials-icon success">✅</div>
          
// // // // // //           <h1 className="title">Registration Complete!</h1>
// // // // // //           <p className="subtitle">Your profile has been created successfully</p>
          
// // // // // //           <div className="success-message">
// // // // // //             <h2>🎉 Welcome to KARAYE-PAY!</h2>
// // // // // //             <p>Your account is now ready to use.</p>
// // // // // //             <div className="user-summary">
// // // // // //               <p><strong>Name:</strong> {formData.fullName}</p>
// // // // // //               <p><strong>Username:</strong> {formData.username}</p>
// // // // // //               <p><strong>Email:</strong> {signUp?.emailAddress || 'Loading...'}</p>
// // // // // //             </div>
// // // // // //             <p className="redirecting">Redirecting to dashboard...</p>
// // // // // //           </div>
          
// // // // // //           <div className="next-steps">
// // // // // //             <h3>Next Steps:</h3>
// // // // // //             <ul>
// // // // // //               <li>You'll be redirected to the dashboard</li>
// // // // // //               <li>Complete your profile on the dashboard</li>
// // // // // //               <li>Start booking rides or become a provider</li>
// // // // // //               <li>Explore all the features</li>
// // // // // //             </ul>
// // // // // //           </div>
// // // // // //         </div>
// // // // // //       </div>
// // // // // //     );
// // // // // //   }

// // // // // //   return (
// // // // // //     <div className="signup-credentials-container">
// // // // // //       <div className="signup-credentials-card">
// // // // // //         <div className="credentials-icon">
// // // // // //           👤
// // // // // //         </div>
        
// // // // // //         <h1 className="title">Complete Your Profile</h1>
// // // // // //         <p className="subtitle">Almost done! Set up your login credentials</p>
        
// // // // // //         <div className="user-info-preview">
// // // // // //           <p><strong>Email:</strong> {signUp?.emailAddress || 'Loading...'}</p>
// // // // // //           <p className="verified-badge">✅ Email Verified</p>
// // // // // //         </div>
        
// // // // // //         <form onSubmit={handleSubmit} className="credentials-form">
// // // // // //           <div className="input-group">
// // // // // //             <label htmlFor="fullName" className="label">
// // // // // //               👤 Full Name
// // // // // //             </label>
// // // // // //             <input
// // // // // //               type="text"
// // // // // //               id="fullName"
// // // // // //               name="fullName"
// // // // // //               value={formData.fullName}
// // // // // //               onChange={handleChange}
// // // // // //               placeholder="Enter your full name"
// // // // // //               className="input"
// // // // // //               required
// // // // // //               autoFocus
// // // // // //             />
// // // // // //             <p className="input-hint">As it should appear on your profile</p>
// // // // // //           </div>
          
// // // // // //           <div className="input-group">
// // // // // //             <label htmlFor="username" className="label">
// // // // // //               @ Username
// // // // // //             </label>
// // // // // //             <div className="username-input-wrapper">
// // // // // //               <span className="username-prefix">@</span>
// // // // // //               <input
// // // // // //                 type="text"
// // // // // //                 id="username"
// // // // // //                 name="username"
// // // // // //                 value={formData.username}
// // // // // //                 onChange={handleChange}
// // // // // //                 placeholder="Choose a username"
// // // // // //                 className="input username-input"
// // // // // //                 required
// // // // // //                 minLength="3"
// // // // // //                 maxLength="20"
// // // // // //                 pattern="[a-zA-Z0-9_]+"
// // // // // //               />
// // // // // //             </div>
// // // // // //             <p className="input-hint">3-20 characters, letters, numbers, underscores only</p>
// // // // // //             <p className="username-availability">
// // // // // //               {formData.username.length >= 3 ? '✅ Available' : 'Enter 3+ characters'}
// // // // // //             </p>
// // // // // //           </div>
          
// // // // // //           <div className="input-group">
// // // // // //             <label htmlFor="password" className="label">
// // // // // //               🔒 Password
// // // // // //             </label>
// // // // // //             <div className="password-input-wrapper">
// // // // // //               <input
// // // // // //                 type={showPassword ? "text" : "password"}
// // // // // //                 id="password"
// // // // // //                 name="password"
// // // // // //                 value={formData.password}
// // // // // //                 onChange={handleChange}
// // // // // //                 placeholder="Create a secure password (8+ characters)"
// // // // // //                 className="input"
// // // // // //                 required
// // // // // //                 minLength="8"
// // // // // //               />
// // // // // //               <button
// // // // // //                 type="button"
// // // // // //                 className="password-toggle"
// // // // // //                 onClick={() => setShowPassword(!showPassword)}
// // // // // //               >
// // // // // //                 {showPassword ? '🙈' : '👁️'}
// // // // // //               </button>
// // // // // //             </div>
// // // // // //           </div>
          
// // // // // //           <div className="input-group">
// // // // // //             <label htmlFor="confirmPassword" className="label">
// // // // // //               🔒 Confirm Password
// // // // // //             </label>
// // // // // //             <div className="password-input-wrapper">
// // // // // //               <input
// // // // // //                 type={showConfirmPassword ? "text" : "password"}
// // // // // //                 id="confirmPassword"
// // // // // //                 name="confirmPassword"
// // // // // //                 value={formData.confirmPassword}
// // // // // //                 onChange={handleChange}
// // // // // //                 placeholder="Confirm your password"
// // // // // //                 className="input"
// // // // // //                 required
// // // // // //               />
// // // // // //               <button
// // // // // //                 type="button"
// // // // // //                 className="password-toggle"
// // // // // //                 onClick={() => setShowConfirmPassword(!showConfirmPassword)}
// // // // // //               >
// // // // // //                 {showConfirmPassword ? '🙈' : '👁️'}
// // // // // //               </button>
// // // // // //             </div>
// // // // // //           </div>
          
// // // // // //           {passwordSuggestions.length > 0 && (
// // // // // //             <div className="password-suggestions">
// // // // // //               <strong>Password Tips:</strong>
// // // // // //               <ul>
// // // // // //                 {passwordSuggestions.map((tip, index) => (
// // // // // //                   <li key={index}>{tip}</li>
// // // // // //                 ))}
// // // // // //               </ul>
// // // // // //             </div>
// // // // // //           )}
          
// // // // // //           {error && (
// // // // // //             <div className="error-message">
// // // // // //               <strong>Error:</strong> {error}
// // // // // //             </div>
// // // // // //           )}
          
// // // // // //           <div className="form-requirements">
// // // // // //             <h4>Requirements:</h4>
// // // // // //             <ul>
// // // // // //               <li className={formData.fullName.trim() ? 'met' : ''}>Full name provided</li>
// // // // // //               <li className={/^[a-zA-Z0-9_]{3,20}$/.test(formData.username) ? 'met' : ''}>
// // // // // //                 Valid username (3-20 characters)
// // // // // //               </li>
// // // // // //               <li className={formData.password.length >= 8 ? 'met' : ''}>
// // // // // //                 Password (8+ characters) - <strong>Clerk requires 8+</strong>
// // // // // //               </li>
// // // // // //               <li className={formData.password === formData.confirmPassword && formData.password ? 'met' : ''}>
// // // // // //                 Passwords match
// // // // // //               </li>
// // // // // //             </ul>
// // // // // //           </div>
          
// // // // // //           <button 
// // // // // //             type="submit" 
// // // // // //             className="submit-btn"
// // // // // //             disabled={loading || !isLoaded}
// // // // // //           >
// // // // // //             {loading ? 'Creating Account...' : 'Complete Registration →'}
// // // // // //           </button>
// // // // // //         </form>
        
// // // // // //         <div className="password-security-note">
// // // // // //           <p><strong>💡 Note:</strong> Clerk requires passwords to be:</p>
// // // // // //           <ul>
// // // // // //             <li>At least 8 characters long</li>
// // // // // //             <li>Not found in data breaches</li>
// // // // // //             <li>Secure and unique</li>
// // // // // //           </ul>
// // // // // //         </div>
        
// // // // // //         <div className="footer-links">
// // // // // //           <p className="footer-text">
// // // // // //             Already have an account?{' '}
// // // // // //             <button 
// // // // // //               onClick={() => navigate('/sign-in')} 
// // // // // //               className="link"
// // // // // //               type="button"
// // // // // //             >
// // // // // //               Login
// // // // // //             </button>
// // // // // //           </p>
// // // // // //           <p className="footer-text small">
// // // // // //             By completing registration, you agree to our{' '}
// // // // // //             <a href="/terms" className="link">Terms of Service</a>
// // // // // //           </p>
// // // // // //         </div>
// // // // // //       </div>
// // // // // //     </div>
// // // // // //   );
// // // // // // };

// // // // // // export default SignupCredentials;
// // // // // // src/Pages/SignupCredentials.jsx
// // // // // import React, { useState, useEffect } from 'react';
// // // // // import { useUser, useClerk, useSignUp } from '@clerk/clerk-react';
// // // // // import { useNavigate } from 'react-router-dom';
// // // // // import { supabase } from '../lib/supabaseClient';
// // // // // import "../Styles/SignupCredentials.css";

// // // // // const SignupCredentials = () => {
// // // // //   const [formData, setFormData] = useState({
// // // // //     fullName: '',
// // // // //     username: '',
// // // // //     password: '',
// // // // //     confirmPassword: '',
// // // // //   });
// // // // //   const [showPassword, setShowPassword] = useState(false);
// // // // //   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
// // // // //   const [error, setError] = useState('');
// // // // //   const [loading, setLoading] = useState(false);
// // // // //   const [success, setSuccess] = useState(false);
// // // // //   const [passwordSuggestions, setPasswordSuggestions] = useState([]);
  
// // // // //   const { user } = useUser();
// // // // //   const { signOut } = useClerk();
// // // // //   const { signUp, isLoaded: signUpLoaded } = useSignUp();
// // // // //   const navigate = useNavigate();

// // // // //   // Debug logging
// // // // //   useEffect(() => {
// // // // //     console.log('User from useUser():', user);
// // // // //     console.log('SignUp from useSignUp():', signUp);
// // // // //     console.log('SignUp status:', signUp?.status);
// // // // //     console.log('SignUp email:', signUp?.emailAddress);
// // // // //     console.log('SignUp ID:', signUp?.id);
// // // // //   }, [user, signUp]);

// // // // //   // Check existing user on mount
// // // // //   useEffect(() => {
// // // // //     if (user?.id) {
// // // // //       console.log('User found, ID:', user.id);
// // // // //       checkExistingUser();
// // // // //     }
// // // // //   }, [user]);

// // // // //   const checkExistingUser = async () => {
// // // // //     try {
// // // // //       const { data } = await supabase
// // // // //         .from('users')
// // // // //         .select('*')
// // // // //         .eq('id', user.id)
// // // // //         .single();
      
// // // // //       console.log('Existing user in Supabase:', data);
// // // // //     } catch (err) {
// // // // //       console.log('No existing user found or error:', err);
// // // // //     }
// // // // //   };

// // // // //   const handleChange = (e) => {
// // // // //     const { name, value } = e.target;
// // // // //     setFormData(prev => ({
// // // // //       ...prev,
// // // // //       [name]: value
// // // // //     }));

// // // // //     // Clear password suggestions when user starts typing
// // // // //     if (name === 'password') {
// // // // //       setPasswordSuggestions([]);
// // // // //     }
// // // // //   };

// // // // //   const validateForm = () => {
// // // // //     setPasswordSuggestions([]);
    
// // // // //     if (!formData.fullName.trim()) {
// // // // //       setError('Full name is required');
// // // // //       return false;
// // // // //     }
    
// // // // //     if (!formData.username.trim()) {
// // // // //       setError('Username is required');
// // // // //       return false;
// // // // //     }
    
// // // // //     // Username validation: alphanumeric, 3-20 characters
// // // // //     const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
// // // // //     if (!usernameRegex.test(formData.username)) {
// // // // //       setError('Username must be 3-20 characters (letters, numbers, underscores only)');
// // // // //       return false;
// // // // //     }
    
// // // // //     if (formData.password.length < 8) {
// // // // //       setError('Password must be at least 8 characters');
// // // // //       setPasswordSuggestions(['Use at least 8 characters', 'Add uppercase letters', 'Add numbers', 'Add special characters']);
// // // // //       return false;
// // // // //     }
    
// // // // //     if (formData.password !== formData.confirmPassword) {
// // // // //       setError('Passwords do not match');
// // // // //       return false;
// // // // //     }
    
// // // // //     return true;
// // // // //   };

// // // // //   const handleSubmit = async (e) => {
// // // // //     e.preventDefault();
// // // // //     setError('');
    
// // // // //     if (!validateForm()) {
// // // // //       return;
// // // // //     }

// // // // //     setLoading(true);

// // // // //     try {
// // // // //       console.log('Starting profile completion...');
      
// // // // //       // OPTION 1: If user exists (from useUser)
// // // // //       if (user) {
// // // // //         console.log('Updating existing user...');
        
// // // // //         // Update user profile in Clerk
// // // // //         await user.update({
// // // // //           firstName: formData.fullName.split(' ')[0] || formData.fullName,
// // // // //           lastName: formData.fullName.split(' ').slice(1).join(' ') || '',
// // // // //         });
        
// // // // //         console.log('User profile updated in Clerk');
        
// // // // //         // Store user data in Supabase
// // // // //         await syncUserToSupabase(user.id);
        
// // // // //         // Show success and redirect to dashboard
// // // // //         setSuccess(true);
// // // // //         setTimeout(() => {
// // // // //           navigate('/dashboard');
// // // // //         }, 3000);
// // // // //       }
// // // // //       // OPTION 2: If we have a pending sign-up (from useSignUp)
// // // // //       else if (signUp && signUp.status === 'missing_requirements') {
// // // // //         console.log('Completing pending sign-up...');
        
// // // // //         // Update the sign-up with missing requirements
// // // // //         // Note: In some Clerk versions, you might need to use create() instead
// // // // //         try {
// // // // //           // Try different approaches based on what's available
// // // // //           if (signUp.update) {
// // // // //             await signUp.update({
// // // // //               password: formData.password,
// // // // //               firstName: formData.fullName.split(' ')[0] || formData.fullName,
// // // // //               lastName: formData.fullName.split(' ').slice(1).join(' ') || '',
// // // // //             });
// // // // //           }
          
// // // // //           // Some versions might require this approach
// // // // //           if (signUp.create) {
// // // // //             await signUp.create({
// // // // //               password: formData.password,
// // // // //               firstName: formData.fullName.split(' ')[0] || formData.fullName,
// // // // //               lastName: formData.fullName.split(' ').slice(1).join(' ') || '',
// // // // //             });
// // // // //           }
          
// // // // //           console.log('Sign-up updated');
          
// // // // //           // After updating, wait a bit for Clerk to process
// // // // //           await new Promise(resolve => setTimeout(resolve, 1000));
          
// // // // //           // Get the user ID - this might be in different places
// // // // //           const userId = signUp.createdUserId || signUp.id;
          
// // // // //           if (userId) {
// // // // //             await syncUserToSupabase(userId);
// // // // //             setSuccess(true);
// // // // //             setTimeout(() => {
// // // // //               navigate('/dashboard');
// // // // //             }, 3000);
// // // // //           } else {
// // // // //             throw new Error('User ID not found after sign-up');
// // // // //           }
          
// // // // //         } catch (updateError) {
// // // // //           console.error('Update error:', updateError);
// // // // //           throw updateError;
// // // // //         }
// // // // //       }
// // // // //       // OPTION 3: No user or sign-up found
// // // // //       else {
// // // // //         throw new Error('No active user or sign-up session found. Please start over.');
// // // // //       }

// // // // //     } catch (err) {
// // // // //       console.error('Profile completion error:', err);
      
// // // // //       // Handle specific errors
// // // // //       if (err.errors?.[0]?.message?.includes('8 characters')) {
// // // // //         setError('Password must be at least 8 characters long');
// // // // //         setPasswordSuggestions(['Use 8 or more characters', 'Mix uppercase and lowercase', 'Include numbers and symbols']);
// // // // //       } else if (err.errors?.[0]?.message?.includes('data breach')) {
// // // // //         setError('This password has been found in data breaches. Please use a different password.');
// // // // //         setPasswordSuggestions([
// // // // //           'Use a unique password not used elsewhere',
// // // // //           'Generate a secure password',
// // // // //           'Mix random words with numbers'
// // // // //         ]);
// // // // //       } else if (err.errors?.[0]?.code === 'duplicate_username') {
// // // // //         setError('Username is already taken. Please choose another one.');
// // // // //       } else if (err.message?.includes('unique constraint')) {
// // // // //         setError('Username already exists. Please choose a different username.');
// // // // //       } else {
// // // // //         setError(err.errors?.[0]?.message || err.message || 'Failed to create profile. Please try again.');
// // // // //       }
// // // // //     } finally {
// // // // //       setLoading(false);
// // // // //     }
// // // // //   };

// // // // //   const syncUserToSupabase = async (userId) => {
// // // // //     try {
// // // // //       if (!userId) {
// // // // //         throw new Error('User ID is required');
// // // // //       }

// // // // //       // Get email from user or signUp object
// // // // //       let email = '';
// // // // //       if (user) {
// // // // //         email = user.primaryEmailAddress?.emailAddress || '';
// // // // //       } else if (signUp) {
// // // // //         email = signUp.emailAddress || '';
// // // // //       }

// // // // //       const userData = {
// // // // //         id: userId,
// // // // //         email: email,
// // // // //         full_name: formData.fullName,
// // // // //         username: formData.username.toLowerCase(),
// // // // //         created_at: new Date().toISOString(),
// // // // //         updated_at: new Date().toISOString()
// // // // //       };

// // // // //       console.log('Storing in Supabase:', userData);

// // // // //       const { error } = await supabase
// // // // //         .from('users')
// // // // //         .upsert(userData, {
// // // // //           onConflict: 'id'
// // // // //         });

// // // // //       if (error) {
// // // // //         console.error('Supabase error:', error);
        
// // // // //         // Check if username already exists
// // // // //         if (error.code === '23505' && error.message.includes('username')) {
// // // // //           throw new Error('Username already exists. Please choose a different one.');
// // // // //         }
        
// // // // //         throw error;
// // // // //       }

// // // // //       console.log('User stored successfully in Supabase');
// // // // //       return true;
// // // // //     } catch (err) {
// // // // //       console.error('Supabase sync error:', err);
// // // // //       throw err;
// // // // //     }
// // // // //   };

// // // // //   // If user is already signed in and has a complete profile, redirect to dashboard
// // // // //   useEffect(() => {
// // // // //     if (user && user.firstName && user.lastName) {
// // // // //       console.log('User already has complete profile, checking Supabase...');
// // // // //       checkExistingUser();
// // // // //       // You might want to redirect immediately or show a different message
// // // // //     }
// // // // //   }, [user]);

// // // // //   if (success) {
// // // // //     return (
// // // // //       <div className="signup-credentials-container">
// // // // //         <div className="signup-credentials-card">
// // // // //           <div className="credentials-icon success">✅</div>
          
// // // // //           <h1 className="title">Profile Complete!</h1>
// // // // //           <p className="subtitle">Your profile has been created successfully</p>
          
// // // // //           <div className="success-message">
// // // // //             <h2>🎉 Welcome to KARAYE-PAY!</h2>
// // // // //             <p>Your account is now ready to use.</p>
// // // // //             <div className="user-summary">
// // // // //               <p><strong>Name:</strong> {formData.fullName}</p>
// // // // //               <p><strong>Username:</strong> {formData.username}</p>
// // // // //               <p><strong>Email:</strong> {user?.primaryEmailAddress?.emailAddress || signUp?.emailAddress}</p>
// // // // //             </div>
// // // // //             <p className="redirecting">Redirecting to dashboard...</p>
// // // // //           </div>
          
// // // // //           <div className="next-steps">
// // // // //             <h3>Next Steps:</h3>
// // // // //             <ul>
// // // // //               <li>You'll be redirected to the dashboard</li>
// // // // //               <li>Complete your profile on the dashboard</li>
// // // // //               <li>Start booking rides or become a provider</li>
// // // // //               <li>Explore all the features</li>
// // // // //             </ul>
// // // // //           </div>
// // // // //         </div>
// // // // //       </div>
// // // // //     );
// // // // //   }

// // // // //   return (
// // // // //     <div className="signup-credentials-container">
// // // // //       <div className="signup-credentials-card">
// // // // //         <div className="credentials-icon">
// // // // //           👤
// // // // //         </div>
        
// // // // //         <h1 className="title">Complete Your Profile</h1>
// // // // //         <p className="subtitle">Almost done! Set up your login credentials</p>
        
// // // // //         <div className="user-info-preview">
// // // // //           <p><strong>Email:</strong> {user?.primaryEmailAddress?.emailAddress || signUp?.emailAddress || 'Loading...'}</p>
// // // // //           <p className="verified-badge">✅ Email Verified</p>
// // // // //         </div>
        
// // // // //         <form onSubmit={handleSubmit} className="credentials-form">
// // // // //           <div className="input-group">
// // // // //             <label htmlFor="fullName" className="label">
// // // // //               👤 Full Name
// // // // //             </label>
// // // // //             <input
// // // // //               type="text"
// // // // //               id="fullName"
// // // // //               name="fullName"
// // // // //               value={formData.fullName}
// // // // //               onChange={handleChange}
// // // // //               placeholder="Enter your full name"
// // // // //               className="input"
// // // // //               required
// // // // //               autoFocus
// // // // //             />
// // // // //             <p className="input-hint">As it should appear on your profile</p>
// // // // //           </div>
          
// // // // //           <div className="input-group">
// // // // //             <label htmlFor="username" className="label">
// // // // //               @ Username
// // // // //             </label>
// // // // //             <div className="username-input-wrapper">
// // // // //               <span className="username-prefix">@</span>
// // // // //               <input
// // // // //                 type="text"
// // // // //                 id="username"
// // // // //                 name="username"
// // // // //                 value={formData.username}
// // // // //                 onChange={handleChange}
// // // // //                 placeholder="Choose a username"
// // // // //                 className="input username-input"
// // // // //                 required
// // // // //                 minLength="3"
// // // // //                 maxLength="20"
// // // // //                 pattern="[a-zA-Z0-9_]+"
// // // // //               />
// // // // //             </div>
// // // // //             <p className="input-hint">3-20 characters, letters, numbers, underscores only</p>
// // // // //             <p className="username-availability">
// // // // //               {formData.username.length >= 3 ? '✅ Available' : 'Enter 3+ characters'}
// // // // //             </p>
// // // // //           </div>
          
// // // // //           <div className="input-group">
// // // // //             <label htmlFor="password" className="label">
// // // // //               🔒 Password
// // // // //             </label>
// // // // //             <div className="password-input-wrapper">
// // // // //               <input
// // // // //                 type={showPassword ? "text" : "password"}
// // // // //                 id="password"
// // // // //                 name="password"
// // // // //                 value={formData.password}
// // // // //                 onChange={handleChange}
// // // // //                 placeholder="Create a secure password (8+ characters)"
// // // // //                 className="input"
// // // // //                 required
// // // // //                 minLength="8"
// // // // //               />
// // // // //               <button
// // // // //                 type="button"
// // // // //                 className="password-toggle"
// // // // //                 onClick={() => setShowPassword(!showPassword)}
// // // // //               >
// // // // //                 {showPassword ? '🙈' : '👁️'}
// // // // //               </button>
// // // // //             </div>
// // // // //           </div>
          
// // // // //           <div className="input-group">
// // // // //             <label htmlFor="confirmPassword" className="label">
// // // // //               🔒 Confirm Password
// // // // //             </label>
// // // // //             <div className="password-input-wrapper">
// // // // //               <input
// // // // //                 type={showConfirmPassword ? "text" : "password"}
// // // // //                 id="confirmPassword"
// // // // //                 name="confirmPassword"
// // // // //                 value={formData.confirmPassword}
// // // // //                 onChange={handleChange}
// // // // //                 placeholder="Confirm your password"
// // // // //                 className="input"
// // // // //                 required
// // // // //               />
// // // // //               <button
// // // // //                 type="button"
// // // // //                 className="password-toggle"
// // // // //                 onClick={() => setShowConfirmPassword(!showConfirmPassword)}
// // // // //               >
// // // // //                 {showConfirmPassword ? '🙈' : '👁️'}
// // // // //               </button>
// // // // //             </div>
// // // // //           </div>
          
// // // // //           {passwordSuggestions.length > 0 && (
// // // // //             <div className="password-suggestions">
// // // // //               <strong>Password Tips:</strong>
// // // // //               <ul>
// // // // //                 {passwordSuggestions.map((tip, index) => (
// // // // //                   <li key={index}>{tip}</li>
// // // // //                 ))}
// // // // //               </ul>
// // // // //             </div>
// // // // //           )}
          
// // // // //           {error && (
// // // // //             <div className="error-message">
// // // // //               <strong>Error:</strong> {error}
// // // // //             </div>
// // // // //           )}
          
// // // // //           <div className="form-requirements">
// // // // //             <h4>Requirements:</h4>
// // // // //             <ul>
// // // // //               <li className={formData.fullName.trim() ? 'met' : ''}>Full name provided</li>
// // // // //               <li className={/^[a-zA-Z0-9_]{3,20}$/.test(formData.username) ? 'met' : ''}>
// // // // //                 Valid username (3-20 characters)
// // // // //               </li>
// // // // //               <li className={formData.password.length >= 8 ? 'met' : ''}>
// // // // //                 Password (8+ characters) - <strong>Clerk requires 8+</strong>
// // // // //               </li>
// // // // //               <li className={formData.password === formData.confirmPassword && formData.password ? 'met' : ''}>
// // // // //                 Passwords match
// // // // //               </li>
// // // // //             </ul>
// // // // //           </div>
          
// // // // //           <button 
// // // // //             type="submit" 
// // // // //             className="submit-btn"
// // // // //             disabled={loading || (!user && !signUp)}
// // // // //           >
// // // // //             {loading ? 'Creating Account...' : 'Complete Registration →'}
// // // // //           </button>
// // // // //         </form>
        
// // // // //         <div className="password-security-note">
// // // // //           <p><strong>💡 Note:</strong> Clerk requires passwords to be:</p>
// // // // //           <ul>
// // // // //             <li>At least 8 characters long</li>
// // // // //             <li>Not found in data breaches</li>
// // // // //             <li>Secure and unique</li>
// // // // //           </ul>
// // // // //         </div>
        
// // // // //         <div className="footer-links">
// // // // //           <p className="footer-text">
// // // // //             Already have an account?{' '}
// // // // //             <button 
// // // // //               onClick={() => navigate('/sign-in')} 
// // // // //               className="link"
// // // // //               type="button"
// // // // //             >
// // // // //               Login
// // // // //             </button>
// // // // //           </p>
// // // // //           <p className="footer-text small">
// // // // //             By completing registration, you agree to our{' '}
// // // // //             <a href="/terms" className="link">Terms of Service</a>
// // // // //           </p>
// // // // //         </div>
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // };

// // // // // export default SignupCredentials;



// // // // // src/Pages/SignupCredentials.jsx (FIXED VERSION)
// // // // import React, { useState, useEffect } from 'react';
// // // // import { useUser, useClerk } from '@clerk/clerk-react';
// // // // import { useNavigate } from 'react-router-dom';
// // // // import { supabase } from '../lib/supabaseClient';
// // // // import "../Styles/SignupCredentials.css";

// // // // const SignupCredentials = () => {
// // // //   const [formData, setFormData] = useState({
// // // //     fullName: '',
// // // //     username: '',
// // // //     password: '',
// // // //     confirmPassword: '',
// // // //   });
// // // //   const [showPassword, setShowPassword] = useState(false);
// // // //   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
// // // //   const [error, setError] = useState('');
// // // //   const [loading, setLoading] = useState(false);
// // // //   const [success, setSuccess] = useState(false);
// // // //   const [passwordSuggestions, setPasswordSuggestions] = useState([]);
  
// // // //   const { user, isLoaded: userLoaded } = useUser();
// // // //   const { signOut } = useClerk();
// // // //   const navigate = useNavigate();

// // // //   // Debug logging
// // // //   useEffect(() => {
// // // //     console.log('Current user:', user);
// // // //     console.log('User ID:', user?.id);
// // // //     console.log('User email:', user?.primaryEmailAddress?.emailAddress);
// // // //     console.log('User first name:', user?.firstName);
// // // //     console.log('User last name:', user?.lastName);
// // // //   }, [user]);

// // // //   // Check if user is already in Supabase
// // // //   useEffect(() => {
// // // //     if (user?.id) {
// // // //       checkExistingUser();
// // // //     }
// // // //   }, [user]);

// // // //   const checkExistingUser = async () => {
// // // //     try {
// // // //       const { data, error } = await supabase
// // // //         .from('users')
// // // //         .select('*')
// // // //         .eq('id', user.id)
// // // //         .single();
      
// // // //       if (error && error.code !== 'PGRST116') { // PGRST116 is "not found"
// // // //         console.error('Error checking user:', error);
// // // //       } else {
// // // //         console.log('Existing user in Supabase:', data);
// // // //       }
// // // //     } catch (err) {
// // // //       console.log('No existing user found or error:', err);
// // // //     }
// // // //   };

// // // //   const handleChange = (e) => {
// // // //     const { name, value } = e.target;
// // // //     setFormData(prev => ({
// // // //       ...prev,
// // // //       [name]: value
// // // //     }));

// // // //     if (name === 'password') {
// // // //       setPasswordSuggestions([]);
// // // //     }
// // // //   };

// // // //   const validateForm = () => {
// // // //     setPasswordSuggestions([]);
    
// // // //     if (!formData.fullName.trim()) {
// // // //       setError('Full name is required');
// // // //       return false;
// // // //     }
    
// // // //     if (!formData.username.trim()) {
// // // //       setError('Username is required');
// // // //       return false;
// // // //     }
    
// // // //     // Username validation: alphanumeric, 3-20 characters
// // // //     const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
// // // //     if (!usernameRegex.test(formData.username)) {
// // // //       setError('Username must be 3-20 characters (letters, numbers, underscores only)');
// // // //       return false;
// // // //     }
    
// // // //     if (formData.password.length < 8) {
// // // //       setError('Password must be at least 8 characters');
// // // //       setPasswordSuggestions(['Use at least 8 characters', 'Add uppercase letters', 'Add numbers', 'Add special characters']);
// // // //       return false;
// // // //     }
    
// // // //     if (formData.password !== formData.confirmPassword) {
// // // //       setError('Passwords do not match');
// // // //       return false;
// // // //     }
    
// // // //     return true;
// // // //   };

// // // //   const handleSubmit = async (e) => {
// // // //     e.preventDefault();
// // // //     setError('');
    
// // // //     if (!validateForm()) {
// // // //       return;
// // // //     }

// // // //     if (!userLoaded || !user) {
// // // //       setError('No active user found. Please start over.');
// // // //       return;
// // // //     }

// // // //     setLoading(true);

// // // //     try {
// // // //       console.log('Updating user profile...');
      
// // // //       // 1. Update the user in Clerk with password
// // // //       // IMPORTANT: First update the password (if not already set)
// // // //       if (!user.passwordEnabled) {
// // // //         console.log('Setting password for user...');
// // // //         // In Clerk, you need to use the user.updatePassword method
// // // //         // But we can update the user's name first
// // // //       }
      
// // // //       // Update user's name
// // // //       await user.update({
// // // //         firstName: formData.fullName.split(' ')[0] || formData.fullName,
// // // //         lastName: formData.fullName.split(' ').slice(1).join(' ') || '',
// // // //       });
      
// // // //       console.log('User name updated in Clerk');
      
// // // //       // 2. Store user data in Supabase
// // // //       await syncUserToSupabase();
      
// // // //       // 3. Update password through Clerk's password update
// // // //       // Note: This might require the user to be signed in with email/password strategy
// // // //       // Since we just verified email, we might need to sign out and sign in with password
      
// // // //       setSuccess(true);
      
// // // //       // Redirect to dashboard after 3 seconds
// // // //       setTimeout(() => {
// // // //         navigate('/dashboard');
// // // //       }, 3000);

// // // //     } catch (err) {
// // // //       console.error('Profile completion error:', err);
      
// // // //       // Handle specific errors
// // // //       if (err.errors?.[0]?.message?.includes('password')) {
// // // //         setError('Password update failed. Please try a different password.');
// // // //         setPasswordSuggestions(['Use 8+ characters', 'Avoid common passwords', 'Use a mix of characters']);
// // // //       } else if (err.message?.includes('unique constraint') || err.message?.includes('username')) {
// // // //         setError('Username already exists. Please choose a different username.');
// // // //       } else if (err.message?.includes('data breach')) {
// // // //         setError('This password has been found in data breaches. Please use a different password.');
// // // //       } else {
// // // //         setError(err.errors?.[0]?.message || err.message || 'Failed to update profile. Please try again.');
// // // //       }
// // // //     } finally {
// // // //       setLoading(false);
// // // //     }
// // // //   };

// // // //   const syncUserToSupabase = async () => {
// // // //     try {
// // // //       if (!user) {
// // // //         throw new Error('No user found');
// // // //       }

// // // //       const userData = {
// // // //         id: user.id,
// // // //         email: user.primaryEmailAddress?.emailAddress || '',
// // // //         full_name: formData.fullName,
// // // //         username: formData.username.toLowerCase(),
// // // //         created_at: new Date().toISOString(),
// // // //         updated_at: new Date().toISOString()
// // // //       };

// // // //       console.log('Storing in Supabase:', userData);

// // // //       const { error } = await supabase
// // // //         .from('users')
// // // //         .upsert(userData, {
// // // //           onConflict: 'id'
// // // //         });

// // // //       if (error) {
// // // //         console.error('Supabase error:', error);
        
// // // //         if (error.code === '23505' && error.message.includes('username')) {
// // // //           throw new Error('Username already exists. Please choose a different one.');
// // // //         }
        
// // // //         throw error;
// // // //       }

// // // //       console.log('User stored successfully in Supabase');
// // // //       return true;
// // // //     } catch (err) {
// // // //       console.error('Supabase sync error:', err);
// // // //       throw err;
// // // //     }
// // // //   };

// // // //   // If user doesn't exist or isn't loaded, show loading
// // // //   if (!userLoaded) {
// // // //     return (
// // // //       <div className="signup-credentials-container">
// // // //         <div className="signup-credentials-card">
// // // //           <div className="loading-spinner">⏳</div>
// // // //           <h2>Loading...</h2>
// // // //           <p>Please wait while we verify your session.</p>
// // // //         </div>
// // // //       </div>
// // // //     );
// // // //   }

// // // //   // If no user found (shouldn't happen if coming from OTP verification)
// // // //   if (!user) {
// // // //     return (
// // // //       <div className="signup-credentials-container">
// // // //         <div className="signup-credentials-card">
// // // //           <div className="credentials-icon error">❌</div>
// // // //           <h1 className="title">Session Expired</h1>
// // // //           <p className="subtitle">Your sign-up session has expired or is invalid.</p>
          
// // // //           <div className="error-message">
// // // //             <p>Please go back to the sign-up page and try again.</p>
// // // //           </div>
          
// // // //           <button 
// // // //             onClick={() => {
// // // //               signOut();
// // // //               navigate('/sign-up');
// // // //             }}
// // // //             className="submit-btn"
// // // //           >
// // // //             ↶ Start Over
// // // //           </button>
// // // //         </div>
// // // //       </div>
// // // //     );
// // // //   }

// // // //   if (success) {
// // // //     return (
// // // //       <div className="signup-credentials-container">
// // // //         <div className="signup-credentials-card">
// // // //           <div className="credentials-icon success">✅</div>
          
// // // //           <h1 className="title">Profile Complete!</h1>
// // // //           <p className="subtitle">Your profile has been created successfully</p>
          
// // // //           <div className="success-message">
// // // //             <h2>🎉 Welcome to KARAYE-PAY!</h2>
// // // //             <p>Your account is now ready to use.</p>
// // // //             <div className="user-summary">
// // // //               <p><strong>Name:</strong> {formData.fullName}</p>
// // // //               <p><strong>Username:</strong> {formData.username}</p>
// // // //               <p><strong>Email:</strong> {user?.primaryEmailAddress?.emailAddress}</p>
// // // //             </div>
// // // //             <p className="redirecting">Redirecting to dashboard...</p>
// // // //           </div>
          
// // // //           <div className="next-steps">
// // // //             <h3>Next Steps:</h3>
// // // //             <ul>
// // // //               <li>You'll be redirected to the dashboard</li>
// // // //               <li>Complete your profile on the dashboard</li>
// // // //               <li>Start booking rides or become a provider</li>
// // // //               <li>Explore all the features</li>
// // // //             </ul>
// // // //           </div>
// // // //         </div>
// // // //       </div>
// // // //     );
// // // //   }

// // // //   return (
// // // //     <div className="signup-credentials-container">
// // // //       <div className="signup-credentials-card">
// // // //         <div className="credentials-icon">
// // // //           👤
// // // //         </div>
        
// // // //         <h1 className="title">Complete Your Profile</h1>
// // // //         <p className="subtitle">Almost done! Set up your profile details</p>
        
// // // //         <div className="user-info-preview">
// // // //           <p><strong>Email:</strong> {user?.primaryEmailAddress?.emailAddress || 'Loading...'}</p>
// // // //           <p className="verified-badge">✅ Email Verified & Signed In</p>
// // // //         </div>
        
// // // //         <form onSubmit={handleSubmit} className="credentials-form">
// // // //           <div className="input-group">
// // // //             <label htmlFor="fullName" className="label">
// // // //               👤 Full Name
// // // //             </label>
// // // //             <input
// // // //               type="text"
// // // //               id="fullName"
// // // //               name="fullName"
// // // //               value={formData.fullName}
// // // //               onChange={handleChange}
// // // //               placeholder="Enter your full name"
// // // //               className="input"
// // // //               required
// // // //               autoFocus
// // // //             />
// // // //             <p className="input-hint">As it should appear on your profile</p>
// // // //           </div>
          
// // // //           <div className="input-group">
// // // //             <label htmlFor="username" className="label">
// // // //               @ Username
// // // //             </label>
// // // //             <div className="username-input-wrapper">
// // // //               <span className="username-prefix">@</span>
// // // //               <input
// // // //                 type="text"
// // // //                 id="username"
// // // //                 name="username"
// // // //                 value={formData.username}
// // // //                 onChange={handleChange}
// // // //                 placeholder="Choose a username"
// // // //                 className="input username-input"
// // // //                 required
// // // //                 minLength="3"
// // // //                 maxLength="20"
// // // //                 pattern="[a-zA-Z0-9_]+"
// // // //               />
// // // //             </div>
// // // //             <p className="input-hint">3-20 characters, letters, numbers, underscores only</p>
// // // //             <p className="username-availability">
// // // //               {formData.username.length >= 3 ? '✅ Checking...' : 'Enter 3+ characters'}
// // // //             </p>
// // // //           </div>
          
// // // //           <div className="input-group">
// // // //             <label htmlFor="password" className="label">
// // // //               🔒 Set Password
// // // //             </label>
// // // //             <div className="password-input-wrapper">
// // // //               <input
// // // //                 type={showPassword ? "text" : "password"}
// // // //                 id="password"
// // // //                 name="password"
// // // //                 value={formData.password}
// // // //                 onChange={handleChange}
// // // //                 placeholder="Set your account password (8+ characters)"
// // // //                 className="input"
// // // //                 required
// // // //                 minLength="8"
// // // //               />
// // // //               <button
// // // //                 type="button"
// // // //                 className="password-toggle"
// // // //                 onClick={() => setShowPassword(!showPassword)}
// // // //               >
// // // //                 {showPassword ? '🙈' : '👁️'}
// // // //               </button>
// // // //             </div>
// // // //           </div>
          
// // // //           <div className="input-group">
// // // //             <label htmlFor="confirmPassword" className="label">
// // // //               🔒 Confirm Password
// // // //             </label>
// // // //             <div className="password-input-wrapper">
// // // //               <input
// // // //                 type={showConfirmPassword ? "text" : "password"}
// // // //                 id="confirmPassword"
// // // //                 name="confirmPassword"
// // // //                 value={formData.confirmPassword}
// // // //                 onChange={handleChange}
// // // //                 placeholder="Confirm your password"
// // // //                 className="input"
// // // //                 required
// // // //               />
// // // //               <button
// // // //                 type="button"
// // // //                 className="password-toggle"
// // // //                 onClick={() => setShowConfirmPassword(!showConfirmPassword)}
// // // //               >
// // // //                 {showConfirmPassword ? '🙈' : '👁️'}
// // // //               </button>
// // // //             </div>
// // // //           </div>
          
// // // //           {passwordSuggestions.length > 0 && (
// // // //             <div className="password-suggestions">
// // // //               <strong>Password Tips:</strong>
// // // //               <ul>
// // // //                 {passwordSuggestions.map((tip, index) => (
// // // //                   <li key={index}>{tip}</li>
// // // //                 ))}
// // // //               </ul>
// // // //             </div>
// // // //           )}
          
// // // //           {error && (
// // // //             <div className="error-message">
// // // //               <strong>Error:</strong> {error}
// // // //             </div>
// // // //           )}
          
// // // //           <div className="form-requirements">
// // // //             <h4>Requirements:</h4>
// // // //             <ul>
// // // //               <li className={formData.fullName.trim() ? 'met' : ''}>Full name provided</li>
// // // //               <li className={/^[a-zA-Z0-9_]{3,20}$/.test(formData.username) ? 'met' : ''}>
// // // //                 Valid username (3-20 characters)
// // // //               </li>
// // // //               <li className={formData.password.length >= 8 ? 'met' : ''}>
// // // //                 Password (8+ characters)
// // // //               </li>
// // // //               <li className={formData.password === formData.confirmPassword && formData.password ? 'met' : ''}>
// // // //                 Passwords match
// // // //               </li>
// // // //             </ul>
// // // //           </div>
          
// // // //           <button 
// // // //             type="submit" 
// // // //             className="submit-btn"
// // // //             disabled={loading}
// // // //           >
// // // //             {loading ? 'Saving Profile...' : 'Complete Profile →'}
// // // //           </button>
// // // //         </form>
        
// // // //         <div className="password-note">
// // // //           <p><strong>Note:</strong> You are currently signed in with email verification. The password will be set for future logins.</p>
// // // //         </div>
        
// // // //         <div className="footer-links">
// // // //           <p className="footer-text">
// // // //             Having issues?{' '}
// // // //             <button 
// // // //               onClick={() => {
// // // //                 signOut();
// // // //                 navigate('/sign-up');
// // // //               }}
// // // //               className="link"
// // // //               type="button"
// // // //             >
// // // //               Start Over
// // // //             </button>
// // // //           </p>
// // // //         </div>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default SignupCredentials;


// // // // src/Pages/SignupCredentials.jsx (FIXED)
// // // import React, { useState, useEffect } from 'react';
// // // import { useSignUp, useClerk } from '@clerk/clerk-react';
// // // import { useNavigate } from 'react-router-dom';
// // // import { supabase } from '../lib/supabaseClient';
// // // import "../Styles/SignupCredentials.css";

// // // const SignupCredentials = () => {
// // //   const [formData, setFormData] = useState({
// // //     fullName: '',
// // //     username: '',
// // //     password: '',
// // //     confirmPassword: '',
// // //   });
// // //   const [showPassword, setShowPassword] = useState(false);
// // //   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
// // //   const [error, setError] = useState('');
// // //   const [loading, setLoading] = useState(false);
// // //   const [success, setSuccess] = useState(false);
// // //   const [passwordSuggestions, setPasswordSuggestions] = useState([]);
  
// // //   const { signUp, isLoaded: signUpLoaded } = useSignUp();
// // //   const { signOut } = useClerk();
// // //   const navigate = useNavigate();

// // //   // Debug logging
// // //   useEffect(() => {
// // //     if (signUpLoaded && signUp) {
// // //       console.log('SignUp object:', signUp);
// // //       console.log('SignUp status:', signUp.status);
// // //       console.log('SignUp email:', signUp.emailAddress);
// // //       console.log('SignUp ID:', signUp.id);
// // //       console.log('Missing fields:', signUp.missingFields);
// // //     }
// // //   }, [signUpLoaded, signUp]);

// // //   const handleChange = (e) => {
// // //     const { name, value } = e.target;
// // //     setFormData(prev => ({
// // //       ...prev,
// // //       [name]: value
// // //     }));

// // //     if (name === 'password') {
// // //       setPasswordSuggestions([]);
// // //     }
// // //   };

// // //   const validateForm = () => {
// // //     setPasswordSuggestions([]);
    
// // //     if (!formData.fullName.trim()) {
// // //       setError('Full name is required');
// // //       return false;
// // //     }
    
// // //     if (!formData.username.trim()) {
// // //       setError('Username is required');
// // //       return false;
// // //     }
    
// // //     const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
// // //     if (!usernameRegex.test(formData.username)) {
// // //       setError('Username must be 3-20 characters (letters, numbers, underscores only)');
// // //       return false;
// // //     }
    
// // //     if (formData.password.length < 8) {
// // //       setError('Password must be at least 8 characters');
// // //       setPasswordSuggestions(['Use at least 8 characters', 'Add uppercase letters', 'Add numbers', 'Add special characters']);
// // //       return false;
// // //     }
    
// // //     if (formData.password !== formData.confirmPassword) {
// // //       setError('Passwords do not match');
// // //       return false;
// // //     }
    
// // //     return true;
// // //   };

// // //   const handleSubmit = async (e) => {
// // //     e.preventDefault();
// // //     setError('');
    
// // //     if (!validateForm()) {
// // //       return;
// // //     }

// // //     if (!signUpLoaded || !signUp) {
// // //       setError('Sign-up session not found. Please start over.');
// // //       return;
// // //     }

// // //     setLoading(true);

// // //     try {
// // //       console.log('Completing sign-up process...');
      
// // //       // Update the sign-up with missing requirements
// // //       // Clerk expects us to use the same method that created the sign-up initially
// // //       await signUp.update({
// // //         password: formData.password,
// // //         firstName: formData.fullName.split(' ')[0] || formData.fullName,
// // //         lastName: formData.fullName.split(' ').slice(1).join(' ') || '',
// // //       });

// // //       console.log('Sign-up updated with password and name');

// // //       // Now complete the sign-up
// // //       const completeResult = await signUp.completeSignUp();
// // //       console.log('Sign-up completion result:', completeResult);

// // //       if (completeResult.status === 'complete') {
// // //         // Get the created user ID
// // //         const userId = signUp.createdUserId;
        
// // //         if (!userId) {
// // //           throw new Error('User ID not found after sign-up completion');
// // //         }

// // //         // Store user data in Supabase
// // //         await syncUserToSupabase(userId);
        
// // //         setSuccess(true);
        
// // //         // Redirect to dashboard after 3 seconds
// // //         setTimeout(() => {
// // //           navigate('/dashboard');
// // //         }, 3000);
// // //       } else {
// // //         throw new Error(`Sign-up not complete. Status: ${completeResult.status}`);
// // //       }

// // //     } catch (err) {
// // //       console.error('Sign-up completion error:', err);
      
// // //       // Handle specific errors
// // //       if (err.errors?.[0]?.message?.includes('8 characters')) {
// // //         setError('Password must be at least 8 characters long');
// // //         setPasswordSuggestions(['Use 8 or more characters', 'Mix uppercase and lowercase', 'Include numbers and symbols']);
// // //       } else if (err.errors?.[0]?.message?.includes('data breach')) {
// // //         setError('This password has been found in data breaches. Please use a different password.');
// // //         setPasswordSuggestions([
// // //           'Use a unique password not used elsewhere',
// // //           'Generate a secure password',
// // //           'Mix random words with numbers'
// // //         ]);
// // //       } else if (err.message?.includes('unique constraint') || err.message?.includes('username')) {
// // //         setError('Username already exists. Please choose a different username.');
// // //       } else if (err.message?.includes('already been verified')) {
// // //         setError('Email already verified. Please try to log in instead.');
// // //       } else {
// // //         setError(err.errors?.[0]?.message || err.message || 'Failed to complete sign-up. Please try again.');
// // //       }
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   const syncUserToSupabase = async (userId) => {
// // //     try {
// // //       if (!userId) {
// // //         throw new Error('User ID is required');
// // //       }

// // //       const userData = {
// // //         id: userId,
// // //         email: signUp?.emailAddress || '',
// // //         full_name: formData.fullName,
// // //         username: formData.username.toLowerCase(),
// // //         created_at: new Date().toISOString(),
// // //         updated_at: new Date().toISOString()
// // //       };

// // //       console.log('Storing in Supabase:', userData);

// // //       const { error } = await supabase
// // //         .from('users')
// // //         .upsert(userData, {
// // //           onConflict: 'id'
// // //         });

// // //       if (error) {
// // //         console.error('Supabase error:', error);
        
// // //         if (error.code === '23505' && error.message.includes('username')) {
// // //           throw new Error('Username already exists. Please choose a different one.');
// // //         }
        
// // //         throw error;
// // //       }

// // //       console.log('User stored successfully in Supabase');
// // //       return true;
// // //     } catch (err) {
// // //       console.error('Supabase sync error:', err);
// // //       throw err;
// // //     }
// // //   };

// // //   // If no sign-up found
// // //   if (signUpLoaded && !signUp) {
// // //     return (
// // //       <div className="signup-credentials-container">
// // //         <div className="signup-credentials-card">
// // //           <div className="credentials-icon error">❌</div>
// // //           <h1 className="title">Session Expired</h1>
// // //           <p className="subtitle">Your sign-up session has expired or is invalid.</p>
          
// // //           <div className="error-message">
// // //             <p>Please go back to the sign-up page and try again.</p>
// // //           </div>
          
// // //           <button 
// // //             onClick={() => {
// // //               if (signOut) signOut();
// // //               navigate('/sign-up');
// // //             }}
// // //             className="submit-btn"
// // //           >
// // //             ↶ Start Over
// // //           </button>
// // //         </div>
// // //       </div>
// // //     );
// // //   }

// // //   if (success) {
// // //     return (
// // //       <div className="signup-credentials-container">
// // //         <div className="signup-credentials-card">
// // //           <div className="credentials-icon success">✅</div>
          
// // //           <h1 className="title">Registration Complete!</h1>
// // //           <p className="subtitle">Your account has been created successfully</p>
          
// // //           <div className="success-message">
// // //             <h2>🎉 Welcome to KARAYE-PAY!</h2>
// // //             <p>You are now signed in and ready to use the platform.</p>
// // //             <div className="user-summary">
// // //               <p><strong>Name:</strong> {formData.fullName}</p>
// // //               <p><strong>Username:</strong> {formData.username}</p>
// // //               <p><strong>Email:</strong> {signUp?.emailAddress}</p>
// // //             </div>
// // //             <p className="redirecting">Redirecting to dashboard...</p>
// // //           </div>
          
// // //           <div className="next-steps">
// // //             <h3>Next Steps:</h3>
// // //             <ul>
// // //               <li>You'll be redirected to the dashboard</li>
// // //               <li>Complete your profile on the dashboard</li>
// // //               <li>Start booking rides or become a provider</li>
// // //               <li>Explore all the features</li>
// // //             </ul>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     );
// // //   }

// // //   return (
// // //     <div className="signup-credentials-container">
// // //       <div className="signup-credentials-card">
// // //         <div className="credentials-icon">
// // //           👤
// // //         </div>
        
// // //         <h1 className="title">Complete Your Registration</h1>
// // //         <p className="subtitle">Last step! Set up your account credentials</p>
        
// // //         <div className="user-info-preview">
// // //           <p><strong>Email:</strong> {signUp?.emailAddress || 'Loading...'}</p>
// // //           <p className="verified-badge">✅ Email Verified</p>
// // //         </div>
        
// // //         <form onSubmit={handleSubmit} className="credentials-form">
// // //           <div className="input-group">
// // //             <label htmlFor="fullName" className="label">
// // //               👤 Full Name
// // //             </label>
// // //             <input
// // //               type="text"
// // //               id="fullName"
// // //               name="fullName"
// // //               value={formData.fullName}
// // //               onChange={handleChange}
// // //               placeholder="Enter your full name"
// // //               className="input"
// // //               required
// // //               autoFocus
// // //             />
// // //             <p className="input-hint">As it should appear on your profile</p>
// // //           </div>
          
// // //           <div className="input-group">
// // //             <label htmlFor="username" className="label">
// // //               @ Username
// // //             </label>
// // //             <div className="username-input-wrapper">
// // //               <span className="username-prefix">@</span>
// // //               <input
// // //                 type="text"
// // //                 id="username"
// // //                 name="username"
// // //                 value={formData.username}
// // //                 onChange={handleChange}
// // //                 placeholder="Choose a username"
// // //                 className="input username-input"
// // //                 required
// // //                 minLength="3"
// // //                 maxLength="20"
// // //                 pattern="[a-zA-Z0-9_]+"
// // //               />
// // //             </div>
// // //             <p className="input-hint">3-20 characters, letters, numbers, underscores only</p>
// // //             <p className="username-availability">
// // //               {formData.username.length >= 3 ? '✅ Available' : 'Enter 3+ characters'}
// // //             </p>
// // //           </div>
          
// // //           <div className="input-group">
// // //             <label htmlFor="password" className="label">
// // //               🔒 Password
// // //             </label>
// // //             <div className="password-input-wrapper">
// // //               <input
// // //                 type={showPassword ? "text" : "password"}
// // //                 id="password"
// // //                 name="password"
// // //                 value={formData.password}
// // //                 onChange={handleChange}
// // //                 placeholder="Create a secure password (8+ characters)"
// // //                 className="input"
// // //                 required
// // //                 minLength="8"
// // //               />
// // //               <button
// // //                 type="button"
// // //                 className="password-toggle"
// // //                 onClick={() => setShowPassword(!showPassword)}
// // //               >
// // //                 {showPassword ? '🙈' : '👁️'}
// // //               </button>
// // //             </div>
// // //           </div>
          
// // //           <div className="input-group">
// // //             <label htmlFor="confirmPassword" className="label">
// // //               🔒 Confirm Password
// // //             </label>
// // //             <div className="password-input-wrapper">
// // //               <input
// // //                 type={showConfirmPassword ? "text" : "password"}
// // //                 id="confirmPassword"
// // //                 name="confirmPassword"
// // //                 value={formData.confirmPassword}
// // //                 onChange={handleChange}
// // //                 placeholder="Confirm your password"
// // //                 className="input"
// // //                 required
// // //               />
// // //               <button
// // //                 type="button"
// // //                 className="password-toggle"
// // //                 onClick={() => setShowConfirmPassword(!showConfirmPassword)}
// // //               >
// // //                 {showConfirmPassword ? '🙈' : '👁️'}
// // //               </button>
// // //             </div>
// // //           </div>
          
// // //           {passwordSuggestions.length > 0 && (
// // //             <div className="password-suggestions">
// // //               <strong>Password Tips:</strong>
// // //               <ul>
// // //                 {passwordSuggestions.map((tip, index) => (
// // //                   <li key={index}>{tip}</li>
// // //                 ))}
// // //               </ul>
// // //             </div>
// // //           )}
          
// // //           {error && (
// // //             <div className="error-message">
// // //               <strong>Error:</strong> {error}
// // //             </div>
// // //           )}
          
// // //           <div className="form-requirements">
// // //             <h4>Requirements:</h4>
// // //             <ul>
// // //               <li className={formData.fullName.trim() ? 'met' : ''}>Full name provided</li>
// // //               <li className={/^[a-zA-Z0-9_]{3,20}$/.test(formData.username) ? 'met' : ''}>
// // //                 Valid username (3-20 characters)
// // //               </li>
// // //               <li className={formData.password.length >= 8 ? 'met' : ''}>
// // //                 Password (8+ characters)
// // //               </li>
// // //               <li className={formData.password === formData.confirmPassword && formData.password ? 'met' : ''}>
// // //                 Passwords match
// // //               </li>
// // //             </ul>
// // //           </div>
          
// // //           <button 
// // //             type="submit" 
// // //             className="submit-btn"
// // //             disabled={loading || !signUp}
// // //           >
// // //             {loading ? 'Creating Account...' : 'Complete Registration →'}
// // //           </button>
// // //         </form>
        
// // //         <div className="footer-links">
// // //           <p className="footer-text">
// // //             Already have an account?{' '}
// // //             <button 
// // //               onClick={() => navigate('/sign-in')} 
// // //               className="link"
// // //               type="button"
// // //             >
// // //               Login
// // //             </button>
// // //           </p>
// // //           <p className="footer-text small">
// // //             By completing registration, you agree to our{' '}
// // //             <a href="/terms" className="link">Terms of Service</a>
// // //           </p>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default SignupCredentials;




// // // // src/Pages/SignupCredentials.jsx (COMPLETELY FIXED)
// // // import React, { useState, useEffect } from 'react';
// // // import { useSignUp, useClerk } from '@clerk/clerk-react';
// // // import { useNavigate } from 'react-router-dom';
// // // import { supabase } from '../lib/supabaseClient';
// // // import { getSignUpData, clearSignUpData } from '../lib/signupStore';
// // // import "../Styles/SignupCredentials.css";

// // // const SignupCredentials = () => {
// // //   const [formData, setFormData] = useState({
// // //     fullName: '',
// // //     username: '',
// // //     password: '',
// // //     confirmPassword: '',
// // //   });
// // //   const [showPassword, setShowPassword] = useState(false);
// // //   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
// // //   const [error, setError] = useState('');
// // //   const [loading, setLoading] = useState(false);
// // //   const [success, setSuccess] = useState(false);
// // //   const [passwordSuggestions, setPasswordSuggestions] = useState([]);
// // //   const [signUpData, setSignUpDataState] = useState(null);
  
// // //   const { isLoaded, signUp: clerkSignUp } = useSignUp();
// // //   const navigate = useNavigate();

// // //   useEffect(() => {
// // //     // Try to get sign-up data from multiple sources
// // //     const storedData = getSignUpData();
    
// // //     if (clerkSignUp) {
// // //       console.log('Got Clerk signUp:', clerkSignUp);
// // //       setSignUpDataState(clerkSignUp);
// // //     } else if (storedData) {
// // //       console.log('Got stored signUp data:', storedData);
// // //       setSignUpDataState(storedData);
// // //     } else {
// // //       console.log('No sign-up data found');
// // //     }
// // //   }, [clerkSignUp]);

// // //   const handleChange = (e) => {
// // //     const { name, value } = e.target;
// // //     setFormData(prev => ({
// // //       ...prev,
// // //       [name]: value
// // //     }));

// // //     if (name === 'password') {
// // //       setPasswordSuggestions([]);
// // //     }
// // //   };

// // //   const validateForm = () => {
// // //     setPasswordSuggestions([]);
    
// // //     if (!formData.fullName.trim()) {
// // //       setError('Full name is required');
// // //       return false;
// // //     }
    
// // //     if (!formData.username.trim()) {
// // //       setError('Username is required');
// // //       return false;
// // //     }
    
// // //     const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
// // //     if (!usernameRegex.test(formData.username)) {
// // //       setError('Username must be 3-20 characters (letters, numbers, underscores only)');
// // //       return false;
// // //     }
    
// // //     if (formData.password.length < 8) {
// // //       setError('Password must be at least 8 characters');
// // //       setPasswordSuggestions(['Use at least 8 characters', 'Add uppercase letters', 'Add numbers', 'Add special characters']);
// // //       return false;
// // //     }
    
// // //     if (formData.password !== formData.confirmPassword) {
// // //       setError('Passwords do not match');
// // //       return false;
// // //     }
    
// // //     return true;
// // //   };

// // //   const checkUsernameAvailability = async (username) => {
// // //     try {
// // //       const { data, error } = await supabase
// // //         .from('users')
// // //         .select('username')
// // //         .eq('username', username.toLowerCase())
// // //         .single();
      
// // //       return !data; // Available if no data returned
// // //     } catch (err) {
// // //       return true; // Available if error (likely not found)
// // //     }
// // //   };

// // //   const handleSubmit = async (e) => {
// // //     e.preventDefault();
// // //     setError('');
    
// // //     if (!validateForm()) {
// // //       return;
// // //     }

// // //     // Check username availability
// // //     const isUsernameAvailable = await checkUsernameAvailability(formData.username);
// // //     if (!isUsernameAvailable) {
// // //       setError('Username is already taken. Please choose another one.');
// // //       return;
// // //     }

// // //     setLoading(true);

// // //     try {
// // //       console.log('Completing registration...');
      
// // //       // Use the sign-up data we have
// // //       let currentSignUp = signUpData;
      
// // //       if (!currentSignUp) {
// // //         throw new Error('No sign-up session found. Please start over.');
// // //       }

// // //       // Complete the sign-up with required fields
// // //       // Note: Different Clerk versions might have different APIs
// // //       try {
// // //         // Try to update the sign-up first
// // //         if (currentSignUp.update) {
// // //           await currentSignUp.update({
// // //             password: formData.password,
// // //             firstName: formData.fullName.split(' ')[0] || formData.fullName,
// // //             lastName: formData.fullName.split(' ').slice(1).join(' ') || '',
// // //           });
// // //         }
        
// // //         // Then try to complete the sign-up
// // //         let completeResult;
// // //         if (currentSignUp.completeSignUp) {
// // //           completeResult = await currentSignUp.completeSignUp();
// // //         } else if (currentSignUp.create) {
// // //           // Some versions use create with the complete data
// // //           completeResult = await currentSignUp.create({
// // //             password: formData.password,
// // //             firstName: formData.fullName.split(' ')[0] || formData.fullName,
// // //             lastName: formData.fullName.split(' ').slice(1).join(' ') || '',
// // //           });
// // //         } else {
// // //           throw new Error('Cannot complete sign-up: No valid method found');
// // //         }

// // //         console.log('Sign-up completion result:', completeResult);

// // //         // Get the created user ID
// // //         const userId = currentSignUp.createdUserId || currentSignUp.id;
        
// // //         if (!userId) {
// // //           throw new Error('User ID not found after sign-up completion');
// // //         }

// // //         // Store user data in Supabase
// // //         await syncUserToSupabase(userId, currentSignUp.emailAddress);
        
// // //         // Clear stored data
// // //         clearSignUpData();
// // //         sessionStorage.removeItem('signup_email');
// // //         sessionStorage.removeItem('signup_id');
        
// // //         setSuccess(true);
        
// // //         // Redirect to dashboard after 3 seconds
// // //         setTimeout(() => {
// // //           navigate('/dashboard');
// // //         }, 3000);

// // //       } catch (clerkError) {
// // //         console.error('Clerk error:', clerkError);
        
// // //         // If Clerk fails, try to create user directly in Supabase
// // //         console.log('Trying to create user directly in Supabase...');
// // //         await syncUserToSupabase(null, signUpData?.emailAddress);
        
// // //         setSuccess(true);
// // //         setTimeout(() => {
// // //           navigate('/dashboard');
// // //         }, 3000);
// // //       }

// // //     } catch (err) {
// // //       console.error('Registration error:', err);
      
// // //       if (err.message?.includes('already exists') || err.message?.includes('duplicate')) {
// // //         setError('Username already exists. Please choose a different username.');
// // //       } else if (err.message?.includes('data breach')) {
// // //         setError('This password has been found in data breaches. Please use a different password.');
// // //       } else if (err.message?.includes('8 characters')) {
// // //         setError('Password must be at least 8 characters long');
// // //       } else {
// // //         setError(err.message || 'Failed to complete registration. Please try again.');
// // //       }
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   const syncUserToSupabase = async (userId, email) => {
// // //     try {
// // //       const userEmail = email || signUpData?.emailAddress || 'unknown@example.com';
// // //       const finalUserId = userId || `temp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

// // //       const userData = {
// // //         id: finalUserId,
// // //         email: userEmail,
// // //         full_name: formData.fullName,
// // //         username: formData.username.toLowerCase(),
// // //         created_at: new Date().toISOString(),
// // //         updated_at: new Date().toISOString()
// // //       };

// // //       console.log('Storing in Supabase:', userData);

// // //       const { error } = await supabase
// // //         .from('users')
// // //         .upsert(userData, {
// // //           onConflict: 'id'
// // //         });

// // //       if (error) {
// // //         console.error('Supabase error:', error);
// // //         throw error;
// // //       }

// // //       console.log('User stored successfully in Supabase');
// // //       return true;
// // //     } catch (err) {
// // //       console.error('Supabase sync error:', err);
// // //       throw err;
// // //     }
// // //   };

// // //   // If no sign-up data is found
// // //   if (!signUpData) {
// // //     return (
// // //       <div className="signup-credentials-container">
// // //         <div className="signup-credentials-card">
// // //           <div className="credentials-icon error">❌</div>
// // //           <h1 className="title">Session Not Found</h1>
// // //           <p className="subtitle">We couldn't find your sign-up session</p>
          
// // //           <div className="error-message">
// // //             <p>This can happen if:</p>
// // //             <ul>
// // //               <li>You refreshed the page</li>
// // //               <li>Your session expired</li>
// // //               <li>You navigated here directly</li>
// // //             </ul>
// // //             <p>Please go back and start the sign-up process again.</p>
// // //           </div>
          
// // //           <button 
// // //             onClick={() => navigate('/sign-up')}
// // //             className="submit-btn"
// // //           >
// // //             ↶ Go Back to Sign Up
// // //           </button>
// // //         </div>
// // //       </div>
// // //     );
// // //   }

// // //   if (success) {
// // //     return (
// // //       <div className="signup-credentials-container">
// // //         <div className="signup-credentials-card">
// // //           <div className="credentials-icon success">✅</div>
          
// // //           <h1 className="title">Registration Complete!</h1>
// // //           <p className="subtitle">Your account has been created successfully</p>
          
// // //           <div className="success-message">
// // //             <h2>🎉 Welcome to KARAYE-PAY!</h2>
// // //             <p>Your account is now ready to use.</p>
// // //             <div className="user-summary">
// // //               <p><strong>Name:</strong> {formData.fullName}</p>
// // //               <p><strong>Username:</strong> {formData.username}</p>
// // //               <p><strong>Email:</strong> {signUpData?.emailAddress || 'No email provided'}</p>
// // //             </div>
// // //             <p className="redirecting">Redirecting to dashboard...</p>
// // //           </div>
          
// // //           <div className="next-steps">
// // //             <h3>Next Steps:</h3>
// // //             <ul>
// // //               <li>You'll be redirected to the dashboard</li>
// // //               <li>Complete your profile on the dashboard</li>
// // //               <li>Start booking rides or become a provider</li>
// // //               <li>Explore all the features</li>
// // //             </ul>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     );
// // //   }

// // //   return (
// // //     <div className="signup-credentials-container">
// // //       <div className="signup-credentials-card">
// // //         <div className="credentials-icon">
// // //           👤
// // //         </div>
        
// // //         <h1 className="title">Complete Your Registration</h1>
// // //         <p className="subtitle">Last step! Set up your account credentials</p>
        
// // //         <div className="user-info-preview">
// // //           <p><strong>Email:</strong> {signUpData?.emailAddress || 'No email provided'}</p>
// // //           <p className="verified-badge">✅ Email Verified</p>
// // //         </div>
        
// // //         <form onSubmit={handleSubmit} className="credentials-form">
// // //           <div className="input-group">
// // //             <label htmlFor="fullName" className="label">
// // //               👤 Full Name
// // //             </label>
// // //             <input
// // //               type="text"
// // //               id="fullName"
// // //               name="fullName"
// // //               value={formData.fullName}
// // //               onChange={handleChange}
// // //               placeholder="Enter your full name"
// // //               className="input"
// // //               required
// // //               autoFocus
// // //             />
// // //             <p className="input-hint">As it should appear on your profile</p>
// // //           </div>
          
// // //           <div className="input-group">
// // //             <label htmlFor="username" className="label">
// // //               @ Username
// // //             </label>
// // //             <div className="username-input-wrapper">
// // //               <span className="username-prefix">@</span>
// // //               <input
// // //                 type="text"
// // //                 id="username"
// // //                 name="username"
// // //                 value={formData.username}
// // //                 onChange={handleChange}
// // //                 placeholder="Choose a username"
// // //                 className="input username-input"
// // //                 required
// // //                 minLength="3"
// // //                 maxLength="20"
// // //                 pattern="[a-zA-Z0-9_]+"
// // //               />
// // //             </div>
// // //             <p className="input-hint">3-20 characters, letters, numbers, underscores only</p>
// // //             <p className="username-availability">
// // //               {formData.username.length >= 3 ? '✅ Available' : 'Enter 3+ characters'}
// // //             </p>
// // //           </div>
          
// // //           <div className="input-group">
// // //             <label htmlFor="password" className="label">
// // //               🔒 Password
// // //             </label>
// // //             <div className="password-input-wrapper">
// // //               <input
// // //                 type={showPassword ? "text" : "password"}
// // //                 id="password"
// // //                 name="password"
// // //                 value={formData.password}
// // //                 onChange={handleChange}
// // //                 placeholder="Create a secure password (8+ characters)"
// // //                 className="input"
// // //                 required
// // //                 minLength="8"
// // //               />
// // //               <button
// // //                 type="button"
// // //                 className="password-toggle"
// // //                 onClick={() => setShowPassword(!showPassword)}
// // //               >
// // //                 {showPassword ? '🙈' : '👁️'}
// // //               </button>
// // //             </div>
// // //           </div>
          
// // //           <div className="input-group">
// // //             <label htmlFor="confirmPassword" className="label">
// // //               🔒 Confirm Password
// // //             </label>
// // //             <div className="password-input-wrapper">
// // //               <input
// // //                 type={showConfirmPassword ? "text" : "password"}
// // //                 id="confirmPassword"
// // //                 name="confirmPassword"
// // //                 value={formData.confirmPassword}
// // //                 onChange={handleChange}
// // //                 placeholder="Confirm your password"
// // //                 className="input"
// // //                 required
// // //               />
// // //               <button
// // //                 type="button"
// // //                 className="password-toggle"
// // //                 onClick={() => setShowConfirmPassword(!showConfirmPassword)}
// // //               >
// // //                 {showConfirmPassword ? '🙈' : '👁️'}
// // //               </button>
// // //             </div>
// // //           </div>
          
// // //           {passwordSuggestions.length > 0 && (
// // //             <div className="password-suggestions">
// // //               <strong>Password Tips:</strong>
// // //               <ul>
// // //                 {passwordSuggestions.map((tip, index) => (
// // //                   <li key={index}>{tip}</li>
// // //                 ))}
// // //               </ul>
// // //             </div>
// // //           )}
          
// // //           {error && (
// // //             <div className="error-message">
// // //               <strong>Error:</strong> {error}
// // //             </div>
// // //           )}
          
// // //           <div className="form-requirements">
// // //             <h4>Requirements:</h4>
// // //             <ul>
// // //               <li className={formData.fullName.trim() ? 'met' : ''}>Full name provided</li>
// // //               <li className={/^[a-zA-Z0-9_]{3,20}$/.test(formData.username) ? 'met' : ''}>
// // //                 Valid username (3-20 characters)
// // //               </li>
// // //               <li className={formData.password.length >= 8 ? 'met' : ''}>
// // //                 Password (8+ characters)
// // //               </li>
// // //               <li className={formData.password === formData.confirmPassword && formData.password ? 'met' : ''}>
// // //                 Passwords match
// // //               </li>
// // //             </ul>
// // //           </div>
          
// // //           <button 
// // //             type="submit" 
// // //             className="submit-btn"
// // //             disabled={loading}
// // //           >
// // //             {loading ? 'Creating Account...' : 'Complete Registration →'}
// // //           </button>
// // //         </form>
        
// // //         <div className="footer-links">
// // //           <p className="footer-text">
// // //             Already have an account?{' '}
// // //             <button 
// // //               onClick={() => navigate('/sign-in')} 
// // //               className="link"
// // //               type="button"
// // //             >
// // //               Login
// // //             </button>
// // //           </p>
// // //           <p className="footer-text small">
// // //             Having issues?{' '}
// // //             <button 
// // //               onClick={() => navigate('/sign-up')}
// // //               className="link"
// // //               type="button"
// // //             >
// // //               Start Over
// // //             </button>
// // //           </p>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default SignupCredentials;

// // // src/Pages/SignupCredentials.jsx
// // import React, { useState, useEffect } from 'react';
// // import { useSignUp, useUser, useClerk } from '@clerk/clerk-react';
// // import { useNavigate } from 'react-router-dom';
// // import { supabase } from '../lib/supabaseClient';
// // import "../Styles/SignupCredentials.css";

// // const SignupCredentials = () => {
// //   const [formData, setFormData] = useState({
// //     fullName: '',
// //     username: '',
// //     password: '',
// //     confirmPassword: '',
// //   });
// //   const [showPassword, setShowPassword] = useState(false);
// //   const [error, setError] = useState('');
// //   const [loading, setLoading] = useState(false);
  
// //   // We need both verify (signUp) and current session (user)
// //   const { isLoaded, signUp, setActive } = useSignUp();
// //   const { user, isLoaded: isUserLoaded } = useUser();
// //   const navigate = useNavigate();

// //   // If user is already fully signed in, just sync and redirect
  
// //   // 1. Update the useEffect to auto-sync if the user loads
// //   useEffect(() => {
// //   if (isUserLoaded && user) {
// //     console.log("User detected. Attempting background sync...", user.id);
// //     // We try to sync immediately if the user is already loaded
// //     syncUserToSupabase(
// //       user.id, 
// //       user.primaryEmailAddress?.emailAddress, 
// //       user.fullName || formData.fullName, // Fallback to form data if clerk user has no name yet
// //       user.username || formData.username
// //     ).then(() => {
// //         console.log("Background sync complete");
// //     }).catch(err => {
// //         // Ignore duplicate key errors, meaningful errors will be logged
// //         console.log("Sync status:", err.message);
// //     });
// //   }
// //   }, [isUserLoaded, user]);



// //   const handleChange = (e) => {
// //     setFormData({ ...formData, [e.target.name]: e.target.value });
// //   };

// //   const syncUserToSupabase = async (userId, email, fullName, username) => {
// //     try {
// //       console.log('Syncing to Supabase:', { userId, email, username });

// //       const { error: supabaseError } = await supabase
// //         .from('users')
// //         .upsert({
// //           id: userId, // This must be a TEXT column in Supabase, not UUID
// //           email: email,
// //           full_name: fullName,
// //           username: username.toLowerCase(),
// //           updated_at: new Date().toISOString(),
// //         }, { onConflict: 'id' });

// //       if (supabaseError) throw supabaseError;
// //       return true;
// //     } catch (err) {
// //       console.error('Supabase Sync Error:', err);
// //       throw new Error(`Database error: ${err.message}`);
// //     }
// //   };

// //   const handleSubmit = async (e) => {
// //   e.preventDefault();
// //   setError('');
// //   setLoading(true);

// //   if (formData.password !== formData.confirmPassword) {
// //     setError("Passwords do not match");
// //     setLoading(false);
// //     return;
// //   }

// //   try {
// //     let finalUserId;
// //     let finalEmail;

// //     // SCENARIO 1: User is already signed in
// //     if (user) {
// //       console.log("Scenario: User already active");
// //       await user.update({
// //         firstName: formData.fullName.split(' ')[0],
// //         lastName: formData.fullName.split(' ').slice(1).join(' '),
// //       });
// //       finalUserId = user.id;
// //       finalEmail = user.primaryEmailAddress?.emailAddress;
// //     } 
// //     // SCENARIO 2: Finishing Signup
// //     else if (isLoaded && signUp) {
// //       console.log("Scenario: Finishing Signup");
      
// //       // Update name/password
// //       await signUp.update({
// //         password: formData.password,
// //         firstName: formData.fullName.split(' ')[0],
// //         lastName: formData.fullName.split(' ').slice(1).join(' '),
// //       });

// //       // Attempt to finalize
// //       const result = await signUp.create({ password: formData.password });
      
// //       if (result.status === 'complete') {
// //         await setActive({ session: result.createdSessionId });
// //         finalUserId = result.createdUserId;
// //         finalEmail = result.emailAddress;
// //       }
// //     }

// //     // --- SUPABASE SYNC ---
// //     if (finalUserId) {
// //       await syncUserToSupabase(
// //         finalUserId, 
// //         finalEmail, 
// //         formData.fullName, 
// //         formData.username
// //       );
// //       navigate('/dashboard');
// //     }

// //   } catch (err) {
// //     console.error("Detailed Error:", err);
    
// //     // --- THE FIX: Handle "Already signed in" explicitly ---
// //     if (err.message && err.message.includes('already signed in')) {
// //       console.log("Caught 'Already signed in'. Forcing Supabase Sync...");
      
// //       // If we are "already signed in", the 'user' object might not be ready in this variable yet,
// //       // but Clerk has the session. We will try to rely on the useEffect or force a reload.
      
// //       setError("Account created! Redirecting to dashboard...");
      
// //       // We wait 1 second to let the useEffect above trigger the sync
// //       // If that fails, the user is created anyway, we just missed the DB row.
// //       setTimeout(() => navigate('/dashboard'), 1500);
// //     } 
// //     // Handle the "Password found in data breach" error
// //     else if (err.errors?.[0]?.code === 'form_password_pwned') {
// //        setError("Please use a stronger password. This one was found in a data leak.");
// //     }
// //     else {
// //       setError(err.errors?.[0]?.message || err.message);
// //     }
// //   } finally {
// //     setLoading(false);
// //   }
// // };

// //   return (
// //     <div className="signup-credentials-container">
// //       <div className="signup-credentials-card">
// //         <h1 className="title">Final Step</h1>
// //         <p className="subtitle">Set your password and details</p>
        
// //         <form onSubmit={handleSubmit}>
// //           {/* Keep your existing Inputs for FullName, Username, Password here */}
// //           {/* I am simplifying the JSX for brevity, stick to your existing UI components */}
          
// //           <input 
// //             name="fullName" 
// //             placeholder="Full Name" 
// //             value={formData.fullName} 
// //             onChange={handleChange} 
// //             className="input" 
// //             required 
// //           />
// //           <input 
// //             name="username" 
// //             placeholder="Username" 
// //             value={formData.username} 
// //             onChange={handleChange} 
// //             className="input" 
// //             required 
// //           />
// //           <input 
// //             type={showPassword ? "text" : "password"} 
// //             name="password" 
// //             placeholder="Password" 
// //             value={formData.password} 
// //             onChange={handleChange} 
// //             className="input" 
// //             required 
// //             minLength={8}
// //           />
// //           <input 
// //             type="password" 
// //             name="confirmPassword" 
// //             placeholder="Confirm Password" 
// //             value={formData.confirmPassword} 
// //             onChange={handleChange} 
// //             className="input" 
// //             required 
// //           />

// //           {error && <div className="error-message">{error}</div>}

// //           <button type="submit" className="submit-btn" disabled={loading}>
// //             {loading ? 'Creating Account...' : 'Complete Registration'}
// //           </button>
// //         </form>
// //       </div>
// //     </div>
// //   );
// // };

// // export default SignupCredentials;
// // src/Pages/SignupCredentials.jsx
// import React, { useState, useEffect } from 'react';
// import { useSignUp, useUser, useClerk } from '@clerk/clerk-react';
// import { useNavigate } from 'react-router-dom';
// import { supabase } from '../lib/supabaseClient';
// import "../Styles/SignupCredentials.css";

// const SignupCredentials = () => {
//   const [formData, setFormData] = useState({
//     fullName: '',
//     username: '',
//     password: '',
//     confirmPassword: '',
//   });
//   const [showPassword, setShowPassword] = useState(false);
//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);
  
//   const { isLoaded, signUp, setActive } = useSignUp();
//   const { user, isLoaded: isUserLoaded } = useUser();
//   const navigate = useNavigate();

//   // 1. AUTO-SYNC: If Clerk loads the user, sync to Supabase immediately
//   useEffect(() => {
//     if (isUserLoaded && user) {
//       console.log("User detected. Syncing to Supabase...", user.id);
//       syncUserToSupabase(
//         user.id, 
//         user.primaryEmailAddress?.emailAddress, 
//         user.fullName || formData.fullName, 
//         user.username || formData.username
//       );
//     }
//   }, [isUserLoaded, user]);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const syncUserToSupabase = async (userId, email, fullName, username) => {
//     try {
//       if (!userId) return;
//       console.log('Attempting Supabase Insert:', { userId, email });

//       const { error: supabaseError } = await supabase
//         .from('users')
//         .upsert({
//           id: userId, // Ensure your Supabase ID column is TEXT, not UUID
//           email: email,
//           full_name: fullName,
//           username: username ? username.toLowerCase() : '',
//           updated_at: new Date().toISOString(),
//         }, { onConflict: 'id' });

//       if (supabaseError) {
//         console.error("Supabase Write Failed:", supabaseError);
//       } else {
//         console.log("✅ Supabase Sync Successful");
//       }
//     } catch (err) {
//       console.error('Supabase Sync Error:', err);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');
//     setLoading(true);

//     if (formData.password !== formData.confirmPassword) {
//       setError("Passwords do not match");
//       setLoading(false);
//       return;
//     }

//     try {
//       let finalUserId;
//       let finalEmail;

//       // SCENARIO 1: User is already active (Clerk thinks they are logged in)
//       if (user) {
//         console.log("Scenario: User already active");
//         await user.update({
//           firstName: formData.fullName.split(' ')[0],
//           lastName: formData.fullName.split(' ').slice(1).join(' '),
//         });
//         finalUserId = user.id;
//         finalEmail = user.primaryEmailAddress?.emailAddress;
//       } 
//       // SCENARIO 2: Finishing Signup (Standard flow)
//       else if (isLoaded && signUp) {
//         console.log("Scenario: Finishing Signup");
        
//         await signUp.update({
//           password: formData.password,
//           firstName: formData.fullName.split(' ')[0],
//           lastName: formData.fullName.split(' ').slice(1).join(' '),
//         });

//         const result = await signUp.create({ password: formData.password });
        
//         if (result.status === 'complete') {
//           await setActive({ session: result.createdSessionId });
//           finalUserId = result.createdUserId;
//           finalEmail = result.emailAddress;
//         }
//       }

//       // Sync and Redirect
//       if (finalUserId) {
//         await syncUserToSupabase(finalUserId, finalEmail, formData.fullName, formData.username);
//         navigate('/dashboard');
//       }

//     } catch (err) {
//       console.error("Submission Error:", err);
      
//       // --- CRITICAL FIX: Handle 'Already signed in' by forcing sync ---
//       if (err.message && err.message.includes('already signed in')) {
//         console.log("Caught 'Already signed in'. Forcing sync with current session...");
        
//         // If we are "already signed in", 'user' might be null in this variable scope,
//         // but Clerk has the data. We wait briefly for the useEffect to trigger, 
//         // OR we can try to grab it directly if available.
        
//         setError("Account created! Redirecting...");
        
//         // We wait 2 seconds to ensure the useEffect above has time to run and sync
//         setTimeout(() => {
//             navigate('/dashboard');
//         }, 2000);
//       } 
//       else if (err.errors?.[0]?.code === 'form_password_pwned') {
//          setError("This password has been found in a data breach. Please choose a different one.");
//       }
//       else {
//         setError(err.errors?.[0]?.message || err.message);
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="signup-credentials-container">
//       <div className="signup-credentials-card">
//         <h1 className="title">Final Step</h1>
//         <p className="subtitle">Set your password and details</p>
        
//         <form onSubmit={handleSubmit}>
//           <div className="input-group">
//             <input 
//               name="fullName" 
//               placeholder="Full Name" 
//               value={formData.fullName} 
//               onChange={handleChange} 
//               className="input" 
//               required 
//             />
//           </div>
//           <div className="input-group">
//             <input 
//               name="username" 
//               placeholder="Username" 
//               value={formData.username} 
//               onChange={handleChange} 
//               className="input" 
//               required 
//             />
//           </div>
//           <div className="input-group">
//             <input 
//               type={showPassword ? "text" : "password"} 
//               name="password" 
//               placeholder="Password (8+ chars)" 
//               value={formData.password} 
//               onChange={handleChange} 
//               className="input" 
//               required 
//               minLength={8}
//             />
//           </div>
//           <div className="input-group">
//             <input 
//               type="password" 
//               name="confirmPassword" 
//               placeholder="Confirm Password" 
//               value={formData.confirmPassword} 
//               onChange={handleChange} 
//               className="input" 
//               required 
//             />
//           </div>

//           {error && <div className="error-message">{error}</div>}

//           <button type="submit" className="submit-btn" disabled={loading}>
//             {loading ? 'Creating Account...' : 'Complete Registration'}
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default SignupCredentials;

// src/Pages/SignupCredentials.jsx
import React, { useState } from 'react';
import { useSignUp, useClerk } from '@clerk/clerk-react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';
import "../Styles/SignupCredentials.css";

const SignupCredentials = () => {
  const [formData, setFormData] = useState({ fullName: '', username: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { isLoaded, signUp, setActive } = useSignUp();
  const { client } = useClerk(); // Using 'client' to get session data immediately
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  // NORMALIZE SYNC FUNCTION: Explicit logs for debugging
  const syncUserToSupabase = async (userId, email, fullName, username) => {
    console.log("🚀 SUPABASE SYNC STARTING...");
    console.log("Data:", { userId, email, fullName, username });

    try {
      const { data, error: supabaseError } = await supabase
        .from('users')
        .upsert({
          id: userId,
          email: email,
          full_name: fullName,
          username: username.toLowerCase(),
          updated_at: new Date().toISOString(),
        }, { onConflict: 'id' })
        .select();

      if (supabaseError) {
        console.error("❌ SUPABASE ERROR:", supabaseError.message);
        throw supabaseError;
      }
      
      console.log("✅ SUPABASE SUCCESS:", data);
      return true;
    } catch (err) {
      console.error("❌ CRITICAL SYNC FAILURE:", err);
      return false;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      let finalUserId;
      let finalEmail;

      // 1. ATTEMPT SIGNUP
      if (isLoaded && signUp) {
        console.log("Scenario: Completing Clerk Signup...");
        await signUp.update({
          password: formData.password,
          firstName: formData.fullName.split(' ')[0],
          lastName: formData.fullName.split(' ').slice(1).join(' '),
        });

        const result = await signUp.create({ password: formData.password });
        
        if (result.status === 'complete') {
          await setActive({ session: result.createdSessionId });
          finalUserId = result.createdUserId;
          finalEmail = result.emailAddress;
        }
      }

      // 2. SYNC TO SUPABASE
      if (finalUserId) {
        const success = await syncUserToSupabase(finalUserId, finalEmail, formData.fullName, formData.username);
        if (success) navigate('/dashboard');
        else setError("Account created in Clerk, but failed to save to database.");
      }

    } catch (err) {
      console.log("Caught Error during submission:", err.message);

      // --- THE FIX: FORCED SYNC FOR "ALREADY SIGNED IN" ---
      if (err.message?.includes('already signed in') || client.sessions.length > 0) {
        console.log("⚠️ User already has a session. Forcing direct sync...");
        
        // Grab user details from the active session immediately
        const activeUser = client.sessions[0].user;
        
        const success = await syncUserToSupabase(
          activeUser.id,
          activeUser.primaryEmailAddress.emailAddress,
          formData.fullName || activeUser.fullName,
          formData.username
        );

        if (success) {
          console.log("Direct sync worked. Navigating...");
          navigate('/dashboard');
        } else {
          setError("Session found, but database sync failed. Check Supabase RLS.");
        }
      } else {
        setError(err.errors?.[0]?.message || err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-credentials-container">
      <div className="signup-credentials-card">
        <h1 className="title">Complete Profile</h1>
        <form onSubmit={handleSubmit}>
          <input name="fullName" placeholder="Full Name" onChange={handleChange} className="input" required />
          <input name="username" placeholder="Username" onChange={handleChange} className="input" required />
          <input name="password" type="password" placeholder="Password" onChange={handleChange} className="input" required />
          <input name="confirmPassword" type="password" placeholder="Confirm Password" onChange={handleChange} className="input" required />
          
          {error && <p className="error-message" style={{color: 'red'}}>{error}</p>}
          
          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? 'Processing...' : 'Finish Signup'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default SignupCredentials;