// AMBOT Product Data Configuration
// Centralized data for the AMBOT scrollytelling experience

export const ambotData = {
    name: 'AMBOT',
    tagline: 'Your Intelligent Digital Companion.',
    finalTagline: 'SMART. FAST. ALWAYS WITH YOU.',

    colors: {
        ambotGreen: '#7ED957',
        ambotBlue: '#2EC5FF',
        deepTechDark: '#0B1220',
    },

    assets: {
        staticBot: '/images/ambot-static.png',
        logoPath: '/assets/Ambot logo png.png',
    },

    features: [
        {
            title: 'AI-Powered Assistance',
            description: 'Intelligent automation that learns and adapts to your workflow.',
            icon: 'brain',
        },
        {
            title: 'Real-Time Automation',
            description: 'Execute tasks instantly with zero delay processing.',
            icon: 'zap',
        },
        {
            title: 'Secure Cloud Sync',
            description: 'Enterprise-grade security with seamless synchronization.',
            icon: 'cloud',
        },
        {
            title: 'Lightning-Fast Responses',
            description: 'Sub-second response times for critical operations.',
            icon: 'bolt',
        },
        {
            title: 'Multi-Platform Ready',
            description: 'Deploy anywhere - desktop, mobile, cloud, or edge.',
            icon: 'layers',
        },
    ],

    storySections: [
        {
            id: 'meet',
            title: 'Meet AMBOT.',
            subtitle: 'Your Intelligent Digital Companion',
            description: 'Next-generation autonomous agents, engineered for a world that never sleeps.',
            range: [0, 0.15],
        },
        {
            id: 'think',
            title: 'Designed to Think.',
            subtitle: 'Precision-engineered for efficiency',
            description: 'Neural networks, adaptive logic, and optimized workflows deliver instant results.',
            range: [0.15, 0.35],
        },
        {
            id: 'execute',
            title: 'Built to Execute.',
            subtitle: 'Adaptive intelligence, redefined',
            description: 'Multi-modal analysis processing inputs in real-time with dynamic learning.',
            range: [0.35, 0.50],
        },
        {
            id: 'copilot',
            title: 'Your Digital Co-Pilot.',
            subtitle: 'Automate everything. Feel nothing else.',
            description: 'AMBOT AI. Designed for growth, crafted for impact.',
            range: [0.50, 0.60],
        },
    ],

    postSequenceContent: {
        technology: {
            title: 'How AMBOT Works',
            subtitle: 'Advanced AI Architecture',
            features: [
                { name: 'Neural Processing', value: '8B Parameters' },
                { name: 'Response Time', value: '<100ms' },
                { name: 'Accuracy Rate', value: '99.9%' },
                { name: 'Uptime', value: '99.99%' },
            ],
        },
        useCases: [
            {
                title: 'Productivity',
                description: 'Automate repetitive tasks and focus on what matters.',
                icon: 'rocket',
            },
            {
                title: 'Support',
                description: '24/7 intelligent assistance for your team and customers.',
                icon: 'headphones',
            },
            {
                title: 'Automation',
                description: 'End-to-end workflow automation with zero manual intervention.',
                icon: 'cog',
            },
        ],
        performance: {
            title: 'Unmatched Performance',
            metrics: [
                { label: 'Speed', value: '10x', description: 'Faster than manual processes' },
                { label: 'Reliability', value: '99.99%', description: 'Enterprise-grade uptime' },
                { label: 'Intelligence', value: 'Adaptive', description: 'Learns from every interaction' },
            ],
        },
    },
};

export type AmbotData = typeof ambotData;
