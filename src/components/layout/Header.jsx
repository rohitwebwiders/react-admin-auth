import React from 'react';
import { User, LogOut, Bell } from 'lucide-react';

const Header = ({ adminUser, onLogout }) => {
  return (
    <header style={styles.header}>
      <div style={styles.brand}>
        <h2>Control Center</h2>
      </div>
      
      <div style={styles.rightNav}>
        <button style={styles.iconBtn}><Bell size={20} /></button>
        
        <div style={styles.profileBadge}>
          <div style={styles.avatar}>
            <User size={18} />
          </div>
          <div style={styles.userInfo}>
            {/* Displays name dynamically from Node API payload */}
            <span style={styles.userName}>{adminUser?.name || 'Administrator'}</span>
            <span style={styles.userRole}>{adminUser?.email || 'admin@system.com'}</span>
          </div>
        </div>

        <button onClick={onLogout} style={styles.logoutBtn} title="Sign Out">
          <LogOut size={18} />
          <span>Exit</span>
        </button>
      </div>
    </header>
  );
};

const styles = {
  header: { height: '64px', backgroundColor: '#ffffff', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 24px', position: 'sticky', top: 0, zIndex: 100 },
  brand: { color: '#0f172a' },
  rightNav: { display: 'flex', alignItems: 'center', gap: '20px' },
  iconBtn: { background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', padding: '8px', borderRadius: '50%' },
  profileBadge: { display: 'flex', alignItems: 'center', gap: '10px', padding: '4px 12px', backgroundColor: '#f8fafc', borderRadius: '30px', border: '1px solid #f1f5f9' },
  avatar: { width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#3b82f6', color: '#fff', display: 'flex', justifyContent: 'center', alignItems: 'center' },
  userInfo: { display: 'flex', flexDirection: 'column', fontSize: '12px' },
  userName: { fontWeight: '600', color: '#334155' },
  userRole: { color: '#64748b', fontSize: '10px' },
  logoutBtn: { display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: '#fef2f2', color: '#ef4444', border: '1px solid #fee2e2', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: '500' }
};

export default Header;