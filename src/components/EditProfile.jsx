import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { User, Mail, Save, RefreshCw } from 'lucide-react';

const EditProfile = ({ adminUser, token }) => {
  // Initialize form state with data from our decoded JWT token
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    currentPassword: '',
    newPassword: '',
    confirmNewPassword: '',
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Sync state if the parent component updates the user data
  useEffect(() => {
    if (adminUser) {
      setFormData((prev) => ({
        ...prev,
        name: adminUser.name || '',
        email: adminUser.email || '',
      }));
    }
  }, [adminUser]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    console.log(formData);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const apiUrl = `${import.meta.env.VITE_API_BASE_URL}/auth/profile/update`;

      // Send data to Node backend, passing the JWT token in the Authorization header
      const response = await axios.put(
        apiUrl,
        {
          name: formData.name,
          email: formData.email,
          currentPassword: formData.currentPassword,
          newPassword: formData.newPassword,
          confirmNewPassword: formData.confirmNewPassword,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage({ type: 'success', text: response.data.message || 'Profile updated successfully!' });

      // Clear password inputs after a successful change
      setFormData((prev) => ({ ...prev, currentPassword: '', newPassword: '', confirmNewPassword: '' }));
    } catch (err) {

      if (err.response?.status === 422) {
        console.log(err.response.data.errors);

        const validationErrors = {};

        err.response.data.errors.forEach((error) => {
          validationErrors[error.path] = error.msg;
          setMessage({
            type: "error",
            text: error.msg,
          });
        });

        console.log(validationErrors);
      } else {
        const errMsg =
          err.response?.data?.message ||
          "Failed to update profile. Please try again.";

        setMessage({
          type: "error",
          text: errMsg,
        });
      }



    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.card}>
      <h2 style={styles.title}>Account Settings</h2>
      <p style={styles.subtitle}>Update your public administrative profile information and credentials.</p>

      {message.text && (
        <div style={message.type === 'success' ? styles.successBox : styles.errorBox}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.inputGroup}>
          <label style={styles.label}><User size={16} /> Full Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            style={styles.input}
          />
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}><Mail size={16} /> Email Address</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            style={styles.input}
          />
        </div>

        <hr style={styles.divider} />
        <h3 style={styles.sectionTitle}>Change Password (Optional)</h3>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Current Password</label>
          <input
            type="password"
            name="currentPassword"
            value={formData.currentPassword || ''}
            onChange={handleChange}
            placeholder="Enter current password"
            style={styles.input}
          />
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>New Password</label>
          <input
            type="password"
            name="newPassword"
            value={formData.newPassword}
            onChange={handleChange}
            placeholder="Enter new password"
            style={styles.input}
          />
        </div>
        <div style={styles.inputGroup}>
          <label style={styles.label}>Confirm New Password</label>
          <input type="password"
            name="confirmNewPassword"
            value={formData.confirmNewPassword}
            onChange={handleChange}
            placeholder="Confirm new password"
            style={styles.input}
          />
        </div>

        <button type="submit" disabled={loading} style={styles.saveBtn}>
          {loading ? <RefreshCw size={18} className="spin" /> : <Save size={18} />}
          <span>{loading ? 'Saving Changes...' : 'Save Settings'}</span>
        </button>
      </form>
    </div>
  );
};

const styles = {
  card: { backgroundColor: '#ffffff', padding: '32px', borderRadius: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', border: '1px solid #e2e8f0', maxWidth: '600px' },
  title: { fontSize: '22px', fontWeight: '700', color: '#0f172a', marginBottom: '6px' },
  subtitle: { fontSize: '14px', color: '#64748b', marginBottom: '24px' },
  form: { display: 'flex', flexDirection: 'column', gap: '20px' },
  inputGroup: { display: 'flex', flexDirection: 'column', gap: '6px' },
  label: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: '600', color: '#334155' },
  input: { padding: '10px 14px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '15px', color: '#0f172a', outline: 'none' },
  divider: { border: '0', borderTop: '1px solid #e2e8f0', margin: '12px 0' },
  sectionTitle: { fontSize: '16px', fontWeight: '600', color: '#0f172a' },
  saveBtn: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', backgroundColor: '#3b82f6', color: '#fff', border: 'none', padding: '12px', borderRadius: '6px', cursor: 'pointer', fontSize: '15px', fontWeight: '600', marginTop: '10px' },
  successBox: { color: '#155724', backgroundColor: '#d4edda', padding: '12px 16px', borderRadius: '6px', fontSize: '14px', marginBottom: '10px', border: '1px solid #c3e6cb' },
  errorBox: { color: '#721c24', backgroundColor: '#f8d7da', padding: '12px 16px', borderRadius: '6px', fontSize: '14px', marginBottom: '10px', border: '1px solid #f5c6cb' }
};

export default EditProfile;