// // src/Components/DashboardHeader.jsx
// import React from 'react';
// import { useClerk } from '@clerk/clerk-react';
// import { useNavigate } from 'react-router-dom';
// import "./DashboardHeader.css";

// const DashboardHeader = () => {
//   const { signOut } = useClerk();
//   const navigate = useNavigate();

//   return (
//     <header className="dash-header">
//       <div className="dash-logo" onClick={() => navigate('/dashboard')}>
//         <span className="icon">🏍️</span>
//         <span className="text">KARAYE-PAY</span>
//       </div>
//       <button className="logout-btn" onClick={() => signOut().then(() => navigate('/'))}>
//         Sign Out
//       </button>
//     </header>
//   );
// };

// export default DashboardHeader;

import React from 'react';
import { useClerk } from '@clerk/clerk-react';
import { useNavigate } from 'react-router-dom';
import "./DashboardHeader.css";

const DashboardHeader = () => {
  const { signOut } = useClerk();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <header className="dash-header">
      <div className="dash-logo" onClick={() => navigate('/dashboard')}>
        <span className="icon">🏍️</span>
        <span className="text">KARAYE-PAY</span>
      </div>
      <div className="header-right">
        <button className="logout-btn" onClick={handleSignOut}>
          Sign Out
        </button>
      </div>
    </header>
  );
};

export default DashboardHeader;