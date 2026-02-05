import React from 'react';
import NavBar from './components/NavBar';
import Overlay from './components/Overlay';
import Scene3D from './components/Scene3D';

function App() {
    return (
        <div className="min-h-screen text-white font-sans selection:bg-mustang-blue-heritage selection:text-white">
            <NavBar />
            <Scene3D />
            <Overlay />
        </div>
    );
}

export default App;
