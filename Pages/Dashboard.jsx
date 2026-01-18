// // src/Pages/Dashboard.jsx
// import React from 'react';
// import DashboardHeader from '../Components/DashboardHeader';
// import ServiceSelector from '../Components/ServiceSelector';
// import "../Styles/Dashboard.css";

// const Dashboard = () => {
//   return (
//     <div className="dashboard-wrapper">
//       <DashboardHeader />
//       <main className="dashboard-content">
//         <div className="welcome-banner">
//           <h1>What are we doing today?</h1>
//           <p>Select a service to get started with Karaye-Pay</p>
//         </div>
//         <ServiceSelector />
//       </main>
//     </div>
//   );
// };

// export default Dashboard;

import React from 'react';
import { useUser } from '@clerk/clerk-react';
import DashboardHeader from '../Components/DashboardHeader';
import ServiceSelector from '../Components/ServiceSelector';
import "../Styles/Dashboard.css";

const Dashboard = () => {
  const { user } = useUser();

  return (
    <div className="dashboard-wrapper">
      <DashboardHeader />
      
      <main className="dashboard-content">
        <div className="welcome-banner">
          <h1>Hello, {user?.firstName || 'Rider'}! 👋</h1>
          <p>What would you like to do today?</p>
        </div>
        
        <ServiceSelector />
      </main>
    </div>
  );
};

export default Dashboard;