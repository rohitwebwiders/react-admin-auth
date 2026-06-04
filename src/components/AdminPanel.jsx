import React, { useState } from 'react'; // 1. Import useState hook

const AdminPanel = () => {
  // 2. Define state to track if the share modal is open or closed
  const [isShareOpen, setIsShareOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    window.location.href = '/';
  };

  return (
    <div style={styles.container}>
      <aside style={styles.sidebar}>
        <h3>Admin Menu</h3>
        <ul style={styles.navList}>
          <li style={styles.navItem}>Dashboard</li>
          <li style={styles.navItem}>Users</li>
          <li style={styles.navItem}>Settings</li>
        </ul>
        <button onClick={handleLogout} style={styles.logoutBtn}>Log Out</button>
      </aside>
      
      <main style={styles.mainContent}>
        <h2>Welcome to the Admin Dashboard</h2>
        <p>This path is secured. Only logged-in administrators should see this content.</p>
        
        {/* 3. Add a button that opens the modal on click */}
        <button 
          onClick={() => setIsShareOpen(true)} 
          style={styles.shareBtn}
        >
          🔗 Share Project
        </button>
        
        <div style={styles.statsRow}>
          <div style={styles.statCard}><h3>1,240</h3><p>Active Users</p></div>
          <div style={styles.statCard}><h3>$14,230</h3><p>Monthly Revenue</p></div>
        </div>

        {/* 4. Conditional Rendering: Only show the modal if isShareOpen is true */}
        {isShareOpen && (
          <div style={styles.modalOverlay}>
            <div style={styles.modalCard}>
              <h3>Share Options</h3>
              <p>Copy link or invite your team members:</p>
              <input 
                type="text" 
                readOnly 
                value={window.location.href} 
                style={styles.modalInput} 
              />
              <div style={styles.modalActions}>
                <button 
                  onClick={() => {
                    navigator.clipboard.writeText(window.location.href);
                    alert("Link copied!");
                  }} 
                  style={styles.copyBtn}
                >
                  Copy Link
                </button>
                <button 
                  onClick={() => setIsShareOpen(false)} 
                  style={styles.closeBtn}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

// Updated styles to include the Modal styling
const styles = {
  container: { display: 'flex', height: '100vh', fontFamily: 'sans-serif', margin: 0 },
  sidebar: { width: '240px', backgroundColor: '#1e293b', color: '#fff', padding: '20px', display: 'flex', flexDirection: 'column' },
  navList: { listStyle: 'none', padding: 0, flexGrow: 1 },
  navItem: { padding: '12px 8px', cursor: 'pointer', borderBottom: '1px solid #334155' },
  mainContent: { flexGrow: 1, padding: '40px', backgroundColor: '#f8fafc' },
  logoutBtn: { backgroundColor: '#ef4444', color: '#fff', border: 'none', padding: '10px', borderRadius: '4px', cursor: 'pointer' },
  shareBtn: { backgroundColor: '#10b981', color: '#fff', border: 'none', padding: '10px 16px', borderRadius: '4px', cursor: 'pointer', fontSize: '14px', marginBottom: '20px' },
  statsRow: { display: 'flex', gap: '20px', marginTop: '20px' },
  statCard: { backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', flex: 1, textAlign: 'center' },
  
  // Modal Specific CSS
  modalOverlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 },
  modalCard: { backgroundColor: '#fff', padding: '24px', borderRadius: '8px', width: '90%', maxWidth: '400px', boxShadow: '0 2px 10px rgba(0,0,0,0.2)' },
  modalInput: { width: '100%', padding: '8px', boxSizing: 'border-box', marginBottom: '15px', borderRadius: '4px', border: '1px solid #ccc' },
  modalActions: { display: 'flex', justifyContent: 'flex-end', gap: '10px' },
  copyBtn: { backgroundColor: '#3b82f6', color: '#fff', border: 'none', padding: '8px 12px', borderRadius: '4px', cursor: 'pointer' },
  closeBtn: { backgroundColor: '#6b7280', color: '#fff', border: 'none', padding: '8px 12px', borderRadius: '4px', cursor: 'pointer' }
};

export default AdminPanel;