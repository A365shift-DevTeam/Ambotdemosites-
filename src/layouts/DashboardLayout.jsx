import React from 'react';
import { Outlet } from 'react-router-dom';

const DashboardLayout = () => {
    return (
        <div style={{ display: 'flex', minHeight: '100vh', flexDirection: 'column' }}>
            <div style={{ flex: 1, position: 'relative' }}>
                <Outlet />
            </div>
        </div>
    );
};

export default DashboardLayout;
