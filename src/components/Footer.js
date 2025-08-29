import React from 'react';

const Footer = () => {
    return (
        <footer className="py-16 text-center" style={{ background: 'linear-gradient(135deg, var(--dark-primary), var(--dark-secondary))', borderTop: '1px solid rgba(255, 107, 157, 0.3)' }}>
            <div className="max-w-4xl mx-auto px-8">
                <p className="text-lg mb-4" style={{ color: 'var(--text-muted)' }}>
                    &copy; 2025 Sara Nicolle Leguizamón Moreno.
                    ☆☆☆
                </p>
                <div className="enhanced-gradient text-center py-3 px-8 rounded-full inline-block">
                    <p className="font-bold text-white">♡ Aprendiendo cada vez más ♡</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
