// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './Pages/LandingPage';
import SignupPhoneNumber from './Pages/SignupPhoneNumber';
import SignupOtp from './Pages/SignupOtp';
import SignupCredentials from './Pages/SignupCredentials';
import SignInPage from './Pages/SignIn';
import Dashboard from './Pages/Dashboard';
import BookRide from './Pages/BookRide'; // New Page
import RentBike from './Pages/RentBike'; // New Page

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Auth Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/sign-in" element={<SignInPage />} />
        <Route path="/sign-up" element={<SignupPhoneNumber />} />
        <Route path="/signup-otp" element={<SignupOtp />} />
        <Route path="/signup-credentials" element={<SignupCredentials />} />
        
        {/* Main Application Routes */}
        <Route path="/dashboard" element={<Dashboard />} />
        
        <Route path="/book-ride" element={<BookRide />} />
        
        <Route path="/rent-bike" element={<RentBike />} />
      </Routes>
    </Router>
  );
}

export default App;