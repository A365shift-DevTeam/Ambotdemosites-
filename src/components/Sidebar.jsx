import React from 'react';
import { NavLink } from 'react-router-dom';
import { Gem, Bot, Car, SprayCan as Spray, Cpu, Sofa, X } from 'lucide-react';

const Sidebar = ({ isOpen, onClose }) => {
    const links = [
        { name: 'Ambot', path: '/ambot', icon: <Bot size={20} /> },
        { name: 'Jewelry', path: '/jewelry', icon: <Gem size={20} /> },
        
        { name: 'Cars', path: '/cars', icon: <Car size={20} /> },
        { name: 'Perfume', path: '/perfume', icon: <Spray size={20} /> },
        { name: 'Technology', path: '/technology', icon: <Cpu size={20} /> },
        { name: 'Furniture', path: '/furniture', icon: <Sofa size={20} /> },
    ];

    return (
        <>
            {/* Overlay for mobile/when open */}
            {isOpen && (
                <div
                    onClick={onClose}
                    style={{
                        position: 'fixed',
                        inset: 0,
                        backgroundColor: 'rgba(0,0,0,0.5)',
                        zIndex: 999
                    }}
                />
            )}

            <aside style={{
                width: '250px',
                backgroundColor: '#111',
                borderRight: '1px solid #222',
                display: 'flex',
                flexDirection: 'column',
                padding: '2rem',
                height: '100vh',
                position: 'fixed',
                left: isOpen ? 0 : '-260px', // Slide in/out
                top: 0,
                zIndex: 1000,
                transition: 'left 0.3s ease-in-out',
                boxShadow: isOpen ? '0 0 20px rgba(0,0,0,0.5)' : 'none'
            }}>
                <div style={{
                    marginBottom: '3rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}>
                    <div style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.5rem',
                        color: 'var(--accent-gold)',
                        letterSpacing: '0.1em'
                    }}>
                        NEXUS
                    </div>
                    <button
                        onClick={onClose}
                        style={{
                            background: 'transparent',
                            border: 'none',
                            color: 'white',
                            cursor: 'pointer'
                        }}
                    >
                        <X size={24} />
                    </button>
                </div>

                <nav style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {links.map((link) => (
                        <NavLink
                            key={link.name}
                            to={link.path}
                            onClick={onClose} // Auto-hide on click
                            style={({ isActive }) => ({
                                display: 'flex',
                                alignItems: 'center',
                                gap: '1rem',
                                color: isActive ? 'var(--accent-gold)' : 'var(--text-muted)',
                                textDecoration: 'none',
                                padding: '0.8rem 1rem',
                                borderRadius: '8px',
                                backgroundColor: isActive ? 'rgba(212, 175, 55, 0.1)' : 'transparent',
                                transition: 'all 0.3s ease',
                                fontFamily: 'var(--font-body)',
                                fontSize: '0.9rem'
                            })}
                        >
                            {link.icon}
                            {link.name}
                        </NavLink>
                    ))}
                </nav>
            </aside>
        </>
    );
};

export default Sidebar;
