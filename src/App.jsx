import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';

function App() {
  return (
    <div className="tw-min-h-screen tw-flex tw-flex-col">
      <Header />
      
      
      <main className="tw-flex-grow">
        <Outlet />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;