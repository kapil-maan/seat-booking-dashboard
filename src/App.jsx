// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App


import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import LoginPage from './components/Auth/LoginPage';
import DashboardLayout from './components/Layout/DashboardLayout';
import StatsOverview from './components/Dashboard/StatsOverview';
import WeekView from './components/Calendar/WeekView';
import SeatGrid from './components/Seats/SeatGrid';
import BookingModal from './components/Booking/BookingModal';
import MyBookings from './components/Booking/MyBookings';

const BookingPage = () => {
  return (
    <div className="space-y-6">
      <WeekView />
      <SeatGrid />
    </div>
  );
};

const AppContent = () => {
  const { isAuthenticated, activeView } = useApp();

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <StatsOverview />;
      case 'book':
        return <BookingPage />;
      case 'my-bookings':
        return <MyBookings />;
      default:
        return <StatsOverview />;
    }
  };

  return (
    <DashboardLayout>
      {renderView()}
      <BookingModal />
    </DashboardLayout>
  );
};

const App = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;