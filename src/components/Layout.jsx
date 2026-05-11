import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

const Layout = ({ children }) => {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 ml-[260px] flex flex-col min-h-screen relative">
        <Header />
        <div id="content-area">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Layout;
