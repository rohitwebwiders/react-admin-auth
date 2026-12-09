import axios from "axios";
import react, { useState } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const ResetPassword = () => {
  const navigate = useNavigate();
  const { token } = useParams();
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [formData, setFormData] = useState({
    token: token,
    password: "",
    confirmNewPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(false);
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);
    try {
      const apiUrl = `${import.meta.env.VITE_API_BASE_URL}/auth/reset-password`;
      const response = await axios.post(apiUrl, formData);
      const { message } = response.data;
      if (message) {
        setSuccess("Password have been reset successfully");
        navigate("/login");
      }
    } catch (err) {
      if (err.response?.status === 422) {
        console.log(err.response.data.errors);
        const validationErrors = {};
        err.response.data.errors.forEach((error) => {
          validationErrors[error.path] = error.msg;
          setError(error.msg);
        });
      } else {
        const errMsg =
          err.response?.data?.message ||
          "Something went wrong. Please try again.";
        setError(errMsg);
        console.log("error ".err);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Reset Password</h2>
        {error && <div style={styles.error}>{error}</div>}
        {success && <div style={styles.success}>{success}</div>}
        <form>
          <div style={styles.inputGroup}>
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              placeholder="Enter password"
              onChange={handleChange}
              style={styles.input}
            />
          </div>
          <div style={styles.inputGroup}>
            <label>Confirm password</label>
            <input
              type="password"
              name="confirmNewPassword"
              value={formData.confirmNewPassword}
              onChange={handleChange}
              style={styles.input}
            />
          </div>
          <div style={styles.inputGroup}>
            <button
              type="submit"
              style={styles.button}
              disabled={loading}
              onClick={handleSubmit}
            >
              {loading ? "Saving" : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  // Simple inline styles for immediate testing
};
const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "80vh",
    fontFamily: "sans-serif",
  },
  card: {
    width: "100%",
    maxWidth: "400px",
    padding: "30px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
  },
  form: { display: "flex", flexDirection: "column", gap: "15px" },
  inputGroup: { display: "flex", flexDirection: "column", gap: "5px" },
  input: {
    padding: "10px",
    borderRadius: "4px",
    border: "1px solid #ccc",
    fontSize: "16px",
  },
  button: {
    padding: "12px",
    borderRadius: "4px",
    border: "none",
    backgroundColor: "#007bff",
    color: "#fff",
    fontSize: "16px",
    cursor: "pointer",
  },
  error: {
    color: "#721c24",
    backgroundColor: "#f8d7da",
    padding: "10px",
    borderRadius: "4px",
    marginBottom: "15px",
  },
  success: {
    color: "#155724",
    backgroundColor: "#d4edda",
    padding: "10px",
    borderRadius: "4px",
    marginBottom: "15px",
  },
};

export default ResetPassword;
