import React from 'react';
import BotShowcase from './BotShowcase';
import SmartFastSection from './SmartFastSection';

// Glassmorphism card style - dark frosted glass effect
const glassCardStyle = {
    background: 'rgba(15, 15, 20, 0.75)',
    backdropFilter: 'blur(20px) saturate(1.4)',
    WebkitBackdropFilter: 'blur(20px) saturate(1.4)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '24px',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
    overflow: 'hidden'
};

// Glass section wrapper style
const glassSectionStyle = {
    position: 'relative' as const,
    zIndex: 30,
    padding: '8rem 4rem',
    background: 'transparent'
};

export default function PostSequenceContent() {
    const images = {
        neural: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
        automation: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80',
        intelligence: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80',
        speed: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80'
    };

    return (
        <div className="relative" style={{ backgroundColor: 'transparent' }}>
            {/* 1. Smart Fast Always With You (Tagline) */}
            <SmartFastSection />

            {/* 2. Bot Showcase (ZigZag) - Bot travels behind these */}
            <BotShowcase />

            {/* 3. AI Capabilities Section - Glassmorphic Cards */}
            <section style={glassSectionStyle}>
                <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
                    <h2 style={{
                        fontFamily: "'Cinzel', serif",
                        fontSize: '3rem',
                        color: 'rgba(255,255,255,0.9)',
                        textAlign: 'center',
                        marginBottom: '4rem',
                        fontWeight: 500,
                        textShadow: '0 2px 20px rgba(0,0,0,0.5)'
                    }}>
                        AI Capabilities
                    </h2>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                        gap: '2rem'
                    }}>
                        {/* Neural Processing - Glass Card */}
                        <div style={glassCardStyle}>
                            <div style={{
                                height: '250px',
                                backgroundImage: `url(${images.neural})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center'
                            }} />
                            <div style={{ padding: '2rem' }}>
                                <h3 style={{
                                    fontFamily: "'Cinzel', serif",
                                    fontSize: '1.5rem',
                                    color: '#7ED957',
                                    marginBottom: '1rem',
                                    textShadow: '0 2px 10px rgba(126, 217, 87, 0.3)'
                                }}>
                                    Neural Processing
                                </h3>
                                <p style={{
                                    fontFamily: "'Manrope', sans-serif",
                                    fontSize: '1rem',
                                    color: 'rgba(255,255,255,0.7)',
                                    lineHeight: 1.8
                                }}>
                                    8 billion parameters powering intelligent decision-making.
                                    Deep learning architecture that understands context and nuance.
                                </p>
                            </div>
                        </div>

                        {/* Automation Engine - Glass Card */}
                        <div style={glassCardStyle}>
                            <div style={{
                                height: '250px',
                                backgroundImage: `url(${images.automation})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center'
                            }} />
                            <div style={{ padding: '2rem' }}>
                                <h3 style={{
                                    fontFamily: "'Cinzel', serif",
                                    fontSize: '1.5rem',
                                    color: '#7ED957',
                                    marginBottom: '1rem',
                                    textShadow: '0 2px 10px rgba(126, 217, 87, 0.3)'
                                }}>
                                    Automation Engine
                                </h3>
                                <p style={{
                                    fontFamily: "'Manrope', sans-serif",
                                    fontSize: '1rem',
                                    color: 'rgba(255,255,255,0.7)',
                                    lineHeight: 1.8
                                }}>
                                    End-to-end workflow automation with zero manual intervention.
                                    From trigger to completion, fully autonomous operation.
                                </p>
                            </div>
                        </div>

                        {/* Adaptive Intelligence - Glass Card */}
                        <div style={glassCardStyle}>
                            <div style={{
                                height: '250px',
                                backgroundImage: `url(${images.intelligence})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center'
                            }} />
                            <div style={{ padding: '2rem' }}>
                                <h3 style={{
                                    fontFamily: "'Cinzel', serif",
                                    fontSize: '1.5rem',
                                    color: '#7ED957',
                                    marginBottom: '1rem',
                                    textShadow: '0 2px 10px rgba(126, 217, 87, 0.3)'
                                }}>
                                    Adaptive Intelligence
                                </h3>
                                <p style={{
                                    fontFamily: "'Manrope', sans-serif",
                                    fontSize: '1rem',
                                    color: 'rgba(255,255,255,0.7)',
                                    lineHeight: 1.8
                                }}>
                                    Learns from every interaction and continuously improves.
                                    Self-optimizing algorithms for peak performance.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. Performance Metrics - Glassmorphic Panel */}
            <section style={glassSectionStyle}>
                <div style={{
                    maxWidth: '1000px',
                    margin: '0 auto',
                    textAlign: 'center',
                    ...glassCardStyle,
                    padding: '4rem',
                    borderRadius: '32px'
                }}>
                    <h2 style={{
                        fontFamily: "'Cinzel', serif",
                        fontSize: '2.5rem',
                        color: 'rgba(255,255,255,0.9)',
                        marginBottom: '2rem',
                        fontWeight: 400
                    }}>
                        Performance Metrics
                    </h2>
                    <p style={{
                        fontFamily: "'Manrope', sans-serif",
                        fontSize: '1.2rem',
                        color: 'rgba(255,255,255,0.6)',
                        lineHeight: 1.8,
                        marginBottom: '4rem'
                    }}>
                        Enterprise-grade reliability meets lightning-fast performance.
                    </p>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(4, 1fr)',
                        gap: '2rem'
                    }}>
                        {[
                            { value: '8B', unit: 'PARAMS', label: 'Parameters' },
                            { value: '<100', unit: 'MS', label: 'Response Time' },
                            { value: '99.9', unit: '%', label: 'Accuracy' },
                            { value: '99.99', unit: '%', label: 'Uptime' }
                        ].map(spec => (
                            <div key={spec.label} style={{
                                textAlign: 'center',
                                padding: '1.5rem',
                                background: 'rgba(126, 217, 87, 0.05)',
                                border: '1px solid rgba(126, 217, 87, 0.2)',
                                borderRadius: '16px'
                            }}>
                                <div style={{
                                    fontFamily: "'Cinzel', serif",
                                    fontSize: '2.5rem',
                                    color: '#7ED957',
                                    fontWeight: 600,
                                    lineHeight: 1,
                                    textShadow: '0 0 30px rgba(126, 217, 87, 0.4)'
                                }}>
                                    {spec.value}
                                </div>
                                <div style={{
                                    fontFamily: "'Manrope', sans-serif",
                                    fontSize: '0.75rem',
                                    color: 'rgba(255,255,255,0.5)',
                                    letterSpacing: '0.1em',
                                    marginTop: '0.5rem'
                                }}>
                                    {spec.unit}
                                </div>
                                <div style={{
                                    fontFamily: "'Manrope', sans-serif",
                                    fontSize: '0.85rem',
                                    color: 'rgba(255,255,255,0.7)',
                                    marginTop: '0.75rem',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.1em'
                                }}>
                                    {spec.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 5. Gallery Section - Glassmorphic Frame */}
            <section style={glassSectionStyle}>
                <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
                    <h2 style={{
                        fontFamily: "'Cinzel', serif",
                        fontSize: '2.5rem',
                        color: 'rgba(255,255,255,0.9)',
                        textAlign: 'center',
                        marginBottom: '4rem',
                        fontWeight: 400,
                        textShadow: '0 2px 20px rgba(0,0,0,0.5)'
                    }}>
                        AI in Action
                    </h2>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(4, 1fr)',
                        gridTemplateRows: 'repeat(2, 250px)',
                        gap: '1rem',
                        ...glassCardStyle,
                        padding: '1.5rem',
                        borderRadius: '32px'
                    }}>
                        <div style={{
                            gridColumn: 'span 2',
                            gridRow: 'span 2',
                            backgroundImage: 'url(https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80)',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            borderRadius: '16px'
                        }} />
                        <div style={{
                            backgroundImage: 'url(https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&q=80)',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            borderRadius: '16px'
                        }} />
                        <div style={{
                            backgroundImage: 'url(https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=400&q=80)',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            borderRadius: '16px'
                        }} />
                        <div style={{
                            backgroundImage: 'url(https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&q=80)',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            borderRadius: '16px'
                        }} />
                        <div style={{
                            backgroundImage: 'url(https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80)',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            borderRadius: '16px'
                        }} />
                    </div>
                </div>
            </section>

            {/* 6. Final CTA Section - Bot rises as hero here */}
            <section style={{
                position: 'relative',
                zIndex: 20, // Lower z to allow bot hero moment
                padding: '12rem 4rem',
                textAlign: 'center',
                background: 'transparent'
            }}>
                <h2 style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: '3.5rem',
                    color: 'rgba(255,255,255,0.9)',
                    marginBottom: '1.5rem',
                    fontWeight: 500,
                    textShadow: '0 4px 30px rgba(0,0,0,0.5)'
                }}>
                    Ready to Automate?
                </h2>
                <p style={{
                    fontFamily: "'Manrope', sans-serif",
                    fontSize: '1.2rem',
                    color: 'rgba(255,255,255,0.6)',
                    marginBottom: '3rem'
                }}>
                    Transform your workflow with AMBOT AI today.
                </p>
                <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <button style={{
                        padding: '1.2rem 3rem',
                        background: 'linear-gradient(135deg, #7ED957 0%, #5BC236 100%)',
                        color: '#050505',
                        border: 'none',
                        borderRadius: '12px',
                        fontFamily: "'Manrope', sans-serif",
                        fontSize: '0.9rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.15em',
                        cursor: 'pointer',
                        transition: 'all 0.3s',
                        boxShadow: '0 10px 40px rgba(126, 217, 87, 0.3)'
                    }}>
                        Get Started
                    </button>
                    <button style={{
                        padding: '1.2rem 3rem',
                        background: 'rgba(255,255,255,0.05)',
                        backdropFilter: 'blur(10px)',
                        color: 'rgba(255,255,255,0.9)',
                        border: '1px solid rgba(126, 217, 87, 0.3)',
                        borderRadius: '12px',
                        fontFamily: "'Manrope', sans-serif",
                        fontSize: '0.9rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.15em',
                        cursor: 'pointer',
                        transition: 'all 0.3s'
                    }}>
                        Learn More
                    </button>
                </div>
            </section>

            {/* 7. Footer */}
            <footer style={{
                position: 'relative',
                zIndex: 30,
                padding: '3rem 4rem',
                borderTop: '1px solid rgba(255,255,255,0.1)',
                textAlign: 'center',
                background: 'rgba(5, 5, 5, 0.8)',
                backdropFilter: 'blur(10px)'
            }}>
                <p style={{
                    fontFamily: "'Manrope', sans-serif",
                    fontSize: '0.8rem',
                    color: 'rgba(255,255,255,0.4)',
                    letterSpacing: '0.1em'
                }}>
                    &copy; {new Date().getFullYear()} AMBOT AI. Intelligent Automation for the Future.
                </p>
            </footer>
        </div>
    );
}
