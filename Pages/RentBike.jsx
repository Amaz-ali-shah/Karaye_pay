// // // // import React, { useState, useEffect } from 'react';
// // // // import { useUser } from '@clerk/clerk-react';
// // // // import { supabase } from '../lib/supabaseClient';
// // // // import DashboardHeader from '../Components/DashboardHeader';
// // // // import "../Styles/RentBike.css";

// // // // const RentBike = () => {
// // // //   const { user } = useUser();
// // // //   const [isRider, setIsRider] = useState(false);
// // // //   const [loading, setLoading] = useState(true);
// // // //   const [riderData, setRiderData] = useState(null);

// // // //   // Form State
// // // //   const [formData, setFormData] = useState({
// // // //     vehicle_model: '',
// // // //     price_per_km: '',
// // // //     phone: ''
// // // //   });

// // // //   useEffect(() => {
// // // //     if (user) {
// // // //       checkRiderStatus();
// // // //     }
// // // //   }, [user]);

// // // //   const checkRiderStatus = async () => {
// // // //     try {
// // // //       const userEmail = user.primaryEmailAddress?.emailAddress;
// // // //       if (!userEmail) return;

// // // //       // Matching your column: email
// // // //       const { data, error } = await supabase
// // // //         .from('riders')
// // // //         .select('*')
// // // //         .eq('email', userEmail)
// // // //         .maybeSingle();

// // // //       if (data) {
// // // //         setIsRider(true);
// // // //         setRiderData(data);
// // // //       }
// // // //     } catch (err) {
// // // //       console.error("Database sync error:", err);
// // // //     } finally {
// // // //       setLoading(false);
// // // //     }
// // // //   };

// // // //   const handleRegister = async (e) => {
// // // //     e.preventDefault();
// // // //     setLoading(true);

// // // //     const newRider = {
// // // //       name: user.fullName,
// // // //       email: user.primaryEmailAddress.emailAddress,
// // // //       vehicle_model: formData.vehicle_model,
// // // //       price_per_km: parseFloat(formData.price_per_km),
// // // //       phone: formData.phone,
// // // //       lat: 27.7244, // Default Sukkur Lat
// // // //       lng: 68.8228, // Default Sukkur Lng
// // // //       rating: 5.0,
// // // //       is_available: true // Matching your column: is_available
// // // //     };

// // // //     const { error } = await supabase.from('riders').insert([newRider]);

// // // //     if (!error) {
// // // //       alert("Registration Successful!");
// // // //       checkRiderStatus();
// // // //     } else {
// // // //       console.error("Insert error:", error);
// // // //       alert("Error: " + error.message);
// // // //       setLoading(false);
// // // //     }
// // // //   };

// // // //   if (loading) return <div className="loading-screen">Loading Provider Mode...</div>;

// // // //   return (
// // // //     <div className="rent-bike-page">
// // // //       <DashboardHeader />
      
// // // //       <div className="rent-content">
// // // //         {!isRider ? (
// // // //           /* REGISTRATION FORM */
// // // //           <div className="registration-card">
// // // //             <div className="form-header">
// // // //               <h2>Become a Provider 🏍️</h2>
// // // //               <p>Register your bike and start receiving ride requests in Sukkur.</p>
// // // //             </div>
            
// // // //             <form onSubmit={handleRegister}>
// // // //               <div className="form-group">
// // // //                 <label>Bike Model</label>
// // // //                 <input 
// // // //                   type="text" 
// // // //                   placeholder="e.g. Honda 125, Suzuki GS150" 
// // // //                   required 
// // // //                   onChange={(e) => setFormData({...formData, vehicle_model: e.target.value})} 
// // // //                 />
// // // //               </div>

// // // //               <div className="form-group">
// // // //                 <label>Price per KM (PKR)</label>
// // // //                 <input 
// // // //                   type="number" 
// // // //                   placeholder="e.g. 40" 
// // // //                   required 
// // // //                   onChange={(e) => setFormData({...formData, price_per_km: e.target.value})} 
// // // //                 />
// // // //               </div>

// // // //               <div className="form-group">
// // // //                 <label>Phone Number</label>
// // // //                 <input 
// // // //                   type="text" 
// // // //                   placeholder="03XXXXXXXXX" 
// // // //                   required 
// // // //                   onChange={(e) => setFormData({...formData, phone: e.target.value})} 
// // // //                 />
// // // //               </div>

// // // //               <button type="submit" className="register-btn">Activate Rider Account</button>
// // // //             </form>
// // // //           </div>
// // // //         ) : (
// // // //           /* PROVIDER DASHBOARD */
// // // //           <div className="provider-dashboard">
// // // //             <div className="welcome-section">
// // // //               <h1>Welcome, {riderData.name.split(' ')[0]}!</h1>
// // // //               <p>Your {riderData.vehicle_model} is visible to passengers.</p>
// // // //             </div>

// // // //             <div className="stats-grid">
// // // //               <div className="stat-item">
// // // //                 <span className="stat-value">⭐ {riderData.rating}</span>
// // // //                 <span className="stat-label">Rating</span>
// // // //               </div>
// // // //               <div className="stat-item">
// // // //                 <span className="stat-value">Rs. {riderData.price_per_km}</span>
// // // //                 <span className="stat-label">Rate / KM</span>
// // // //               </div>
// // // //               <div className="stat-item">
// // // //                 <span className={`status-badge ${riderData.is_available ? 'online' : 'offline'}`}>
// // // //                   {riderData.is_available ? 'Online' : 'Offline'}
// // // //                 </span>
// // // //                 <span className="stat-label">Availability</span>
// // // //               </div>
// // // //             </div>

// // // //             <div className="live-requests-card">
// // // //               <div className="radar-box">
// // // //                 <div className="radar-wave"></div>
// // // //                 <div className="radar-center"></div>
// // // //               </div>
// // // //               <h3>Searching for Passengers</h3>
// // // //               <p>Keep the app open to receive real-time ride alerts.</p>
// // // //             </div>

// // // //             <div className="history-preview">
// // // //               <h3>Recent Activity</h3>
// // // //               <div className="empty-history">
// // // //                 <p>No recent rides found. Your history will appear here once you complete your first trip.</p>
// // // //               </div>
// // // //             </div>
// // // //           </div>
// // // //         )}
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default RentBike;
// // // import React, { useState, useEffect } from 'react';
// // // import { useUser } from '@clerk/clerk-react';
// // // import { supabase } from '../lib/supabaseClient';
// // // import DashboardHeader from '../Components/DashboardHeader';
// // // import "../Styles/RentBike.css";

// // // const RentBike = () => {
// // //   const { user } = useUser();
// // //   const [isRider, setIsRider] = useState(false);
// // //   const [loading, setLoading] = useState(true);
// // //   const [riderData, setRiderData] = useState(null);

// // //   const [formData, setFormData] = useState({
// // //     vehicle_model: '',
// // //     price_per_km: '',
// // //     phone: ''
// // //   });

// // //   useEffect(() => {
// // //     if (user) {
// // //       checkRiderStatus();
// // //     }
// // //   }, [user]);

// // //   const checkRiderStatus = async () => {
// // //     try {
// // //       const userEmail = user.primaryEmailAddress?.emailAddress;
// // //       if (!userEmail) return;

// // //       const { data, error } = await supabase
// // //         .from('riders')
// // //         .select('*')
// // //         .eq('email', userEmail)
// // //         .maybeSingle();

// // //       if (data) {
// // //         setIsRider(true);
// // //         setRiderData(data);
// // //       }
// // //     } catch (err) {
// // //       console.error("Database sync error:", err);
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   const handleRegister = async (e) => {
// // //     e.preventDefault();
// // //     setLoading(true);

// // //     const newRider = {
// // //       name: user?.fullName || "Anonymous",
// // //       email: user?.primaryEmailAddress?.emailAddress,
// // //       vehicle_model: formData.vehicle_model,
// // //       price_per_km: parseFloat(formData.price_per_km),
// // //       phone: formData.phone,
// // //       lat: 27.7244,
// // //       lng: 68.8228,
// // //       rating: 5.0,
// // //       is_available: true 
// // //     };

// // //     const { error } = await supabase.from('riders').insert([newRider]);

// // //     if (!error) {
// // //       // Re-fetch data immediately
// // //       await checkRiderStatus();
// // //     } else {
// // //       console.error("Insert error:", error);
// // //       alert("Error: " + error.message);
// // //       setLoading(false);
// // //     }
// // //   };

// // //   // If loading, show a centered spinner or text to prevent white screen
// // //   if (loading) return (
// // //     <div className="loading-container">
// // //       <div className="spinner"></div>
// // //       <p>Syncing with Server...</p>
// // //     </div>
// // //   );

// // //   return (
// // //     <div className="rent-bike-page">
// // //       <DashboardHeader />
      
// // //       <div className="rent-content">
// // //         {!isRider ? (
// // //           <div className="registration-card">
// // //             <div className="form-header">
// // //               <h2>Become a Provider 🏍️</h2>
// // //               <p>Register your bike and start receiving requests.</p>
// // //             </div>
            
// // //             <form onSubmit={handleRegister}>
// // //               <div className="form-group">
// // //                 <label>Bike Model</label>
// // //                 <input 
// // //                   type="text" 
// // //                   placeholder="e.g. Honda 125" 
// // //                   required 
// // //                   onChange={(e) => setFormData({...formData, vehicle_model: e.target.value})} 
// // //                 />
// // //               </div>

// // //               <div className="form-group">
// // //                 <label>Price per KM (PKR)</label>
// // //                 <input 
// // //                   type="number" 
// // //                   placeholder="e.g. 40" 
// // //                   required 
// // //                   onChange={(e) => setFormData({...formData, price_per_km: e.target.value})} 
// // //                 />
// // //               </div>

// // //               <div className="form-group">
// // //                 <label>Phone Number</label>
// // //                 <input 
// // //                   type="text" 
// // //                   placeholder="03XXXXXXXXX" 
// // //                   required 
// // //                   onChange={(e) => setFormData({...formData, phone: e.target.value})} 
// // //                 />
// // //               </div>

// // //               <button type="submit" className="register-btn">Activate Rider Account</button>
// // //             </form>
// // //           </div>
// // //         ) : (
// // //           <div className="provider-dashboard">
// // //             <div className="welcome-section">
// // //               {/* Added ?. to prevent crashing if riderData is still null */}
// // //               <h1>Welcome, {riderData?.name?.split(' ')[0]}!</h1>
// // //               <p>Your {riderData?.vehicle_model} is ready for rides.</p>
// // //             </div>

// // //             <div className="stats-grid">
// // //               <div className="stat-item">
// // //                 <span className="stat-value">⭐ {riderData?.rating}</span>
// // //                 <span className="stat-label">Rating</span>
// // //               </div>
// // //               <div className="stat-item">
// // //                 <span className="stat-value">Rs. {riderData?.price_per_km}</span>
// // //                 <span className="stat-label">Rate / KM</span>
// // //               </div>
// // //               <div className="stat-item">
// // //                 <span className={`status-badge ${riderData?.is_available ? 'online' : 'offline'}`}>
// // //                   {riderData?.is_available ? 'Online' : 'Offline'}
// // //                 </span>
// // //                 <span className="stat-label">Status</span>
// // //               </div>
// // //             </div>

// // //             <div className="live-requests-card">
// // //               <div className="radar-box">
// // //                 <div className="radar-wave"></div>
// // //                 <div className="radar-center"></div>
// // //               </div>
// // //               <h3>Looking for Passengers...</h3>
// // //             </div>
// // //           </div>
// // //         )}
// // //       </div>
// // //     </div>
// // //   );
// // // };

// export default RentBike;
import React, { useState, useEffect } from 'react';
import { useUser } from '@clerk/clerk-react';
import { supabase } from '../lib/supabaseClient';
import DashboardHeader from '../Components/DashboardHeader';
import "../Styles/RentBike.css";

const RentBike = () => {
  const { user } = useUser();
  const [isRider, setIsRider] = useState(false);
  const [loading, setLoading] = useState(true);
  const [riderData, setRiderData] = useState(null);

  const [formData, setFormData] = useState({
    vehicle_model: '',
    price_per_km: '',
    phone: ''
  });

  useEffect(() => {
    if (user) {
      checkRiderStatus();
    }
  }, [user]);

  const checkRiderStatus = async () => {
    try {
      const userEmail = user.primaryEmailAddress?.emailAddress;
      if (!userEmail) return;

      const { data, error } = await supabase
        .from('riders')
        .select('*')
        .eq('email', userEmail)
        .maybeSingle();

      if (data) {
        setIsRider(true);
        setRiderData(data);
      }
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);

    const newRider = {
      name: user?.fullName || "Rider",
      email: user?.primaryEmailAddress?.emailAddress,
      vehicle_model: formData.vehicle_model,
      price_per_km: parseFloat(formData.price_per_km),
      phone: formData.phone,
      lat: 27.7244,
      lng: 68.8228,
      rating: 5.0,
      is_available: true 
    };

    const { error } = await supabase.from('riders').insert([newRider]);

    if (!error) {
      // Logic Fix: Manually set local state so the UI doesn't wait for a re-fetch
      setRiderData(newRider);
      setIsRider(true);
      setLoading(false);
    } else {
      alert("Registration failed: " + error.message);
      setLoading(false);
    }
  };

  // If we are loading and don't have rider data yet, show the loader
  if (loading && !riderData) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p style={{color: '#000'}}>Loading Dashboard...</p>
      </div>
    );
  }

  return (
    <div className="rent-bike-page">
      <DashboardHeader />
      
      <div className="rent-content">
        {!isRider ? (
          <div className="registration-card">
            <h2>Become a Provider 🏍️</h2>
            <form onSubmit={handleRegister}>
              <div className="form-group">
                <label>Bike Model</label>
                <input type="text" placeholder="e.g. Honda 125" required 
                  onChange={(e) => setFormData({...formData, vehicle_model: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Price per KM (PKR)</label>
                <input type="number" placeholder="40" required 
                  onChange={(e) => setFormData({...formData, price_per_km: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input type="text" placeholder="03XXXXXXXXX" required 
                  onChange={(e) => setFormData({...formData, phone: e.target.value})} />
              </div>
              <button type="submit" className="register-btn">Activate Account</button>
            </form>
          </div>
        ) : (
          <div className="provider-dashboard">
            <div className="welcome-section">
              {/* Safety check: if riderData exists, show it, otherwise show a placeholder */}
              <h1>Welcome, {riderData?.name ? riderData.name.split(' ')[0] : 'Rider'}!</h1>
              <p>Your {riderData?.vehicle_model || 'Bike'} is now live.</p>
            </div>

            <div className="stats-grid">
              <div className="stat-item">
                <span className="stat-value">⭐ {riderData?.rating || '5.0'}</span>
                <span className="stat-label">Rating</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">Rs. {riderData?.price_per_km || '0'}</span>
                <span className="stat-label">Rate/KM</span>
              </div>
              <div className="stat-item">
                <span className={`status-badge ${riderData?.is_available ? 'online' : 'offline'}`}>
                  {riderData?.is_available ? 'Online' : 'Offline'}
                </span>
                <span className="stat-label">Status</span>
              </div>
            </div>

            <div className="live-requests-card">
              <div className="radar-box">
                <div className="radar-wave"></div>
                <div className="radar-center"></div>
              </div>
              <h3>Searching for Passengers...</h3>
              <p>New ride requests will appear here in real-time.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RentBike;