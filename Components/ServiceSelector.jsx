// // src/Components/ServiceSelector.jsx
// import React from 'react';
// import { useNavigate } from 'react-router-dom';
// import "./ServiceSelector.css";

// const ServiceSelector = () => {
//   const navigate = useNavigate();

//   return (
//     <div className="selector-container">
//       <div className="selection-card booking" onClick={() => navigate('/book-ride')}>
//         <div className="card-icon">📍</div>
//         <h2>Book a Ride</h2>
//         <p>Need a lift? Find the nearest rider instantly with live tracking.</p>
//         <button className="action-btn">Find a Ride</button>
//       </div>

//       <div className="selection-card renting" onClick={() => navigate('/rent-bike')}>
//         <div className="card-icon">🔑</div>
//         <h2>Rent a Bike</h2>
//         <p>Want to earn? See available orders or manage your rental history.</p>
//         <button className="action-btn">Manage Rentals</button>
//       </div>
//     </div>
//   );
// };

// export default ServiceSelector;import React from 'react';
import { useNavigate } from 'react-router-dom';
import "./ServiceSelector.css";

const ServiceSelector = () => {
  const navigate = useNavigate();

  return (
    <div className="selector-container">
      {/* Option 1: Book A Ride */}
      <div className="selection-card booking" onClick={() => navigate('/book-ride')}>
        <div className="card-icon">📍</div>
        <h2>Book a Ride</h2>
        <p>Choose your pickup & drop-off. Select top-rated riders near you instantly.</p>
        <button className="action-btn">Find a Ride</button>
      </div>

      {/* Option 2: Rent A Bike */}
      <div className="selection-card renting" onClick={() => navigate('/rent-bike')}>
        <div className="card-icon">🔑</div>
        <h2>Rent a Bike</h2>
        <p>Provider Mode: View available orders, check your history, and earn money.</p>
        <button className="action-btn">Provider Dashboard</button>
      </div>
    </div>
  );
};

export default ServiceSelector;