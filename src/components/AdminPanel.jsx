import React, { useState, useEffect } from 'react';
import Sidebar from './layout/Sidebar';
import Header from './layout/Header';
import Footer from './layout/Footer';

const AdminPanel = () => {
    const [adminUser, setAdminUser] = useState(null);

    useEffect(() => {
        // Read token saved during authentication step
        const token = localStorage.getItem('authToken');
        if (token) {
            try {
                // Splitting JWT layout components to read embedded profile fields
                const base64Url = token.split('.')[1];
                const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
                const jsonPayload = decodeURIComponent(
                    window.atob(base64)
                        .split('')
                        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
                        .join('')
                );

                const decoded = JSON.parse(jsonPayload);
                // Map data directly from your specific API response structure
                setAdminUser({
                    name: decoded.name || 'Admin User',
                    email: decoded.email
                });
            } catch (error) {
                console.error("Failed to extract token details:", error);
            }
        }
    }, []);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    window.location.href = '/';
  };

  return (
      <div style={styles.wrapper}>
          {/* 1. Left Navigation Menu Column */}
          <Sidebar />

          {/* 2. Main Area Wrapping Top Header, Body & Bottom Footer */}
          <div style={styles.mainLayout}>
              <Header adminUser={adminUser} onLogout={handleLogout} />
        
              <main style={styles.contentBody}>
                  <div style={styles.welcomeCard}>
                      <h2>Welcome Back, {adminUser?.name || 'Admin'}! 👋</h2>
                      <p>Here is what is happening with your system configuration parameters today.</p>
                  </div>

                  <div style={styles.statsRow}>
                      <div style={styles.statCard}><h3>1,240</h3><p>Active Users</p></div>
                      <div style={styles.statCard}><h3>$14,230</h3><p>Monthly Revenue</p></div>
                      <div style={styles.statCard}><h3>99.9%</h3><p>Server Uptime</p></div>
                  </div>
              </main>

              <Footer />
          </div>
    </div>
  );
};

const styles = {
    wrapper: { display: 'flex', width: '100vw', height: '100vh', overflow: 'hidden', backgroundColor: '#f8fafc' },
    mainLayout: { flex: 1, display: 'flex', flexDirection: 'column', height: '100vh', overflowY: 'auto' },
    contentBody: { flex: 1, padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px' },
    welcomeCard: { backgroundColor: '#ffffff', padding: '24px', borderRadius: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', border: '1px solid #e2e8f0' },
    statsRow: { display: 'flex', gap: '24px' },
    statCard: { backgroundColor: '#ffffff', padding: '24px', borderRadius: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', border: '1px solid #e2e8f0', flex: 1, textAlign: 'center' }
};

export default AdminPanel;