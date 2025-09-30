import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { USER_ROLES, authService } from '../Services/api';

const Sidebar = ({ userRole }) => {
  // Generate className for NavLink based on active state
  const getNavLinkClass = (isActive) => {
    return `flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200
      ${isActive 
        ? 'bg-white/30 text-white font-medium shadow-md backdrop-blur-sm border border-white/20'
        : 'text-white hover:bg-white/15 hover:text-white'}
    `;
  };
  
  // Generate className for the icon based on active state
  const getIconClass = (isActive) => {
    return `mr-3 ${isActive ? 'text-white' : 'text-white'}`;
  };
  
  // Common menu items for all dashboards
  const commonMenuItems = [
    {
      name: 'Dashboard',
      path: `/${userRole}/dashboard`,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
    },
    {
      name: 'Attendance',
      path: `/${userRole}/attendance`,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
    }
  ];
  
  // Additional menu items for admin
  const adminMenuItems = userRole === USER_ROLES.ADMIN 
    ? [
        {
          name: 'Employee Details',
          path: `/${userRole}/employees`,
          icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          ),
        }
      ]
    : [];
  
  // Group the items into categories
  const categoryGroups = [
    {
      title: "Main",
      items: commonMenuItems
    },
    ...(adminMenuItems.length > 0 ? [{
      title: "Administration",
      items: adminMenuItems
    }] : [])
  ];
  
  const handleLogout = () => {
    authService.logout().then(() => {
      window.location.href = '/login'; // Force page refresh to clear state
    });
  };

  return (
    <div className="bg-gradient-to-b from-blue-950 to-blue-800 text-white w-72 min-h-screen p-4 transition-all duration-300 shadow-xl relative flex flex-col">
      
      {/* Logo section */}
      <div className="mb-8 flex items-center justify-center">
        <div className="flex items-center justify-start space-x-3">
          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg border border-gray-200">
            <span className="text-lg font-bold text-blue-950">VS</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-white">Fashion Studio</h1>
        </div>
      </div>
      
      {/* Navigation */}
      <nav className="mt-8 flex-grow">
        {categoryGroups.map((group, idx) => (
          <div key={idx} className="mb-6">
            {/* Category title */}
            <h2 className="text-xs font-semibold text-white uppercase tracking-wider px-4 mb-3 bg-blue-900/60 py-1.5 rounded-md shadow-sm">
              {group.title}
            </h2>
            
            {/* Menu items */}
            <ul className="space-y-1.5">
              {group.items.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) => getNavLinkClass(isActive)}
                    end={item.path.endsWith('dashboard')} /* Add 'end' prop to match only exact path */
                  >
                    {({ isActive }) => (
                      <>
                        <div className="flex items-center">
                          <span className={getIconClass(isActive)}>
                            {item.icon}
                          </span>
                          <span>{item.name}</span>
                        </div>
                        
                        {/* Badge */}
                        {item.badge && (
                          <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                            {item.badge}
                          </span>
                        )}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      
      {/* Logout Button */}
      <div className="mt-auto border-t border-white/20 pt-4">
        <button 
          onClick={handleLogout}
          className="flex items-center w-full px-4 py-3 rounded-xl transition-all duration-200 text-white hover:bg-white/15"
        >
          <span className="mr-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
          </span>
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;