import React from 'react';

const Footer = () => {
    return (
        <>
        <footer style={{ width: '100%', padding: '20px 0', backgroundColor: '#f5f5f5', textAlign: 'center', marginTop: 'auto' }}>
            <p style={{ margin: 0, color: '#555' }}>
                © {new Date().getFullYear()} rBuilt. All rights reserved.
            </p>
            <p style={{ margin: '5px 0 0 0', color: '#777', fontSize: '0.9em' }}>
                Designed and Developed with ❤️
            </p>
        </footer>

    </>
    );
}

export default Footer;
