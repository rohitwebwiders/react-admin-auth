import React from 'react';

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <span>&copy; {new Date().getFullYear()} Admin Auth System. All rights reserved.</span>
      <span style={styles.version}>v1.0.0 Enterprise</span>
    </footer>
  );
};

const styles = {
  footer: { height: '48px', borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 24px', backgroundColor: '#ffffff', fontSize: '12px', color: '#64748b' },
  version: { fontBg: '#f1f5f9', padding: '2px 8px', borderRadius: '4px' }
};

// 🌟 THIS IS WHAT WAS MISSING OR MISSPELLED 🌟
export default Footer;