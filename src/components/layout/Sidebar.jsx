import React from 'react';
import { LayoutDashboard, Users, Settings, ShieldCheck } from 'lucide-react';

const Sidebar = () => {
  return (
    <aside style={styles.sidebar}>
      <div style={styles.logoSection}>
        <ShieldCheck size={28} color="#3b82f6" />
        <span style={styles.logoText}>ADMIN<b style={{color: '#3b82f6'}}>PANEL</b></span>
      </div>
      
      <nav style={styles.nav}>
        <a href="#dashboard" style={{...styles.navLink, ...styles.activeLink}}>
          <LayoutDashboard size={18} />
          <span>Dashboard</span>
        </a>
        <a href="#users" style={styles.navLink}>
          <Users size={18} />
          <span>Manage Users</span>
        </a>
        <a href="#settings" style={styles.navLink}>
          <Settings size={18} />
          <span>System Settings</span>
        </a>
      </nav>
    </aside>
  );
};

const styles = {
  sidebar: { width: '260px', backgroundColor: '#0f172a', color: '#94a3b8', height: '100vh', display: 'flex', flexDirection: 'column', position: 'sticky', top: 0 },
  logoSection: { display: 'flex', alignItems: 'center', gap: '10px', padding: '24px', borderBottom: '1px solid #1e293b' },
  logoText: { color: '#ffffff', fontSize: '18px', fontWeight: '700', letterSpacing: '0.5px' },
  nav: { flexGrow: 1, padding: '24px 16px', display: 'flex', flexDirection: 'column', gap: '8px' },
  navLink: { display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', color: '#94a3b8', textDecoration: 'none', borderRadius: '8px', fontSize: '14px', fontWeight: '500', transition: 'all 0.2s' },
  activeLink: { backgroundColor: '#1e293b', color: '#ffffff' }
};

export default Sidebar;