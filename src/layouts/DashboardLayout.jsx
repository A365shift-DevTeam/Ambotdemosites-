import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { Menu } from 'lucide-react';

const DashboardLayout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
    const closeSidebar = () => setIsSidebarOpen(false);

    return (
        <div style={{ display: 'flex', minHeight: '100vh', flexDirection: 'column' }}>
            {/* Mobile Header for Toggle */}
            <div style={{
                position: 'fixed',
                top: 0,
                left: 0,
                zIndex: 1001,
                padding: '1rem',
                display: 'flex',
                alignItems: 'center'
            }}>
                <button
                    onClick={toggleSidebar}
                    style={{
                        background: 'rgba(0,0,0,0.5)',
                        border: 'none',
                        color: 'white',
                        padding: '0.5rem',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        display: isSidebarOpen ? 'none' : 'block' // Hide toggle when sidebar is open (optional, but cleaner if sidebar has close btn)
                    }}
                >
                    <Menu size={24} />
                </button>
            </div>

            <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />

            {/* Main Content - No margin left since sidebar is overlay/auto-hide */}
            <div style={{ flex: 1, position: 'relative' }}>
                <Outlet />
            </div>
        </div>
    );
};

export default DashboardLayout;
