import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const navigate = useNavigate();
  // 1. Setup local state for form inputs and messages
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');

  // 2. Handle input changes dynamically
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // 3. Handle form submission to Node API
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const apiUrl = `${import.meta.env.VITE_API_BASE_URL}/auth/login`; // Matches your Node route (e.g., /api/login)
      
      const response = await axios.post(apiUrl, {
        email: formData.email,
        password: formData.password,
      });

      // Assuming your Node API returns { token: "JWT_TOKEN_HERE" }
        const { token } = response.data.data;

      if (token) {
        // Save token securely in localStorage for subsequent authenticated requests
        localStorage.setItem('authToken', token);
        setSuccess('Login successful!');
          alert('Login successful!');
          navigate('/admin');
        // Optional: Redirect user or update global auth state here
        console.log('Token Saved:', token);
      }
    } catch (err) {
      // Capture error message from Node backend if available
      const errMsg = err.response?.data?.message || 'Something went wrong. Please try again.';
      setError(errMsg);
    } finally {
      setLoading(false);
    }
  };

  // 4. Component UI layout
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Login</h2>
        
        {error && <div style={styles.error}>{error}</div>}
        {success && <div style={styles.success}>{success}</div>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.inputGroup}>
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="enter your email"
              style={styles.input}
            />
          </div>

          <div style={styles.inputGroup}>
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="••••••••"
              style={styles.input}
            />
          </div>

          <button type="submit" disabled={loading} style={styles.button}>
            {loading ? 'Logging in...' : 'Sign In'}
          </button>
        </form>
        <p> Forgot your password? <a href="/forgot-password">Click here</a></p>
      </div>
    </div>
  );
};

// Simple inline styles for immediate testing
const styles = {
  container: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh', fontFamily: 'sans-serif' },
  card: { width: '100%', maxWidth: '400px', padding: '30px', border: '1px solid #ccc', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' },
  form: { display: 'flex', flexDirection: 'column', gap: '15px' },
  inputGroup: { display: 'flex', flexDirection: 'column', gap: '5px' },
  input: { padding: '10px', borderRadius: '4px', border: '1px solid #ccc', fontSize: '16px' },
  button: { padding: '12px', borderRadius: '4px', border: 'none', backgroundColor: '#007bff', color: '#fff', fontSize: '16px', cursor: 'pointer' },
  error: { color: '#721c24', backgroundColor: '#f8d7da', padding: '10px', borderRadius: '4px', marginBottom: '15px' },
  success: { color: '#155724', backgroundColor: '#d4edda', padding: '10px', borderRadius: '4px', marginBottom: '15px' }
};

export default Login;