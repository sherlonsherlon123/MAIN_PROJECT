import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { GraduationCap, User, Lock, Shield, Mail, Users, ArrowLeft } from "lucide-react";

const TeacherLogin = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    teacherId: "",
    password: "",
  });

  const [focusedField, setFocusedField] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5001/api/auth/login", {
        ...formData,
        role: "teacher",
      });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      localStorage.setItem("name", res.data.name);
      localStorage.setItem("userId", res.data.userId);
      navigate("/teacher-dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div style={styles.container}>
      {/* Left Side - Branding */}
      <div style={styles.leftPanel}>
        <div style={styles.brandingContent}>
          <div style={styles.logoContainer}>
            <Users size={48} color="#fff" strokeWidth={2} />
          </div>
          <h1 style={styles.brandTitle}>EduPortal</h1>
          <p style={styles.brandSubtitle}>
            Empowering Teachers, Inspiring Futures
          </p>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div style={styles.rightPanel}>
        <button
          onClick={() => navigate("/")}
          style={styles.backButton}
          aria-label="Back to Home"
        >
          <ArrowLeft size={20} />
          <span>Back to Home</span>
        </button>
        <div style={styles.formContainer}>
          <div style={styles.header}>
            <h2 style={styles.title}>Welcome Back!</h2>
            <p style={styles.subtitle}>Sign in to access your teacher portal</p>
          </div>

          <form style={styles.form} onSubmit={handleSubmit}>
            {/* Email Field */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>Email Address</label>
              <div
                style={{
                  ...styles.inputWrapper,
                  ...(focusedField === "email" ? styles.inputWrapperFocused : {}),
                }}
              >
                <Mail
                  size={20}
                  color={focusedField === "email" ? "#2ca02c" : "#94a3b8"}
                  style={styles.icon}
                />
                <input
                  type="email"
                  name="email"
                  placeholder="teacher@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField(null)}
                  required
                  style={styles.input}
                />
              </div>
            </div>

            {/* Password Field */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>Password</label>
              <div
                style={{
                  ...styles.inputWrapper,
                  ...(focusedField === "password" ? styles.inputWrapperFocused : {}),
                }}
              >
                <Lock
                  size={20}
                  color={focusedField === "password" ? "#2ca02c" : "#94a3b8"}
                  style={styles.icon}
                />
                <input
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  onFocus={() => setFocusedField("password")}
                  onBlur={() => setFocusedField(null)}
                  required
                  style={styles.input}
                />
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div style={styles.optionsRow}>
              <label style={styles.rememberMe}>
                <input type="checkbox" style={styles.checkbox} />
                <span style={styles.rememberText}>Remember me</span>
              </label>
              <a href="/teacher-register" style={styles.forgotPassword}>
                Register New Account
              </a>
            </div>

            {/* Security Notice */}
            <div style={styles.securityNotice}>
              <Shield size={16} color="#64748b" />
              <span style={styles.securityText}>
                Your session is secured with encryption
              </span>
            </div>

            {/* Submit Button */}
            <button type="submit" style={styles.button}>
              Access Dashboard
            </button>
          </form>

          {/* Footer */}
          <div style={styles.footer}>
            <p style={styles.footerText}>
              Having trouble? <a href="#" style={styles.footerLink}>Contact IT Support</a>
            </p>
            <p style={styles.footerSubtext}>
              Administrator access? <a href="#" style={styles.adminLink}>Admin Portal</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
  },
  leftPanel: {
    flex: 1,
    background: "linear-gradient(135deg, #c62e39 0%, #e63946 50%, #d62839 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    overflow: "hidden",
  },
  brandingContent: {
    textAlign: "center",
    zIndex: 1,
    padding: "40px",
  },
  logoContainer: {
    width: "90px",
    height: "90px",
    background: "rgba(255, 255, 255, 0.25)",
    borderRadius: "22px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 24px",
    backdropFilter: "blur(10px)",
    border: "2px solid rgba(255, 255, 255, 0.3)",
  },
  brandTitle: {
    fontSize: "48px",
    fontWeight: "700",
    color: "#fff",
    marginBottom: "12px",
    letterSpacing: "-1px",
  },
  brandSubtitle: {
    fontSize: "17px",
    color: "rgba(255, 255, 255, 0.95)",
    fontWeight: "300",
    maxWidth: "450px",
    lineHeight: "1.7",
    marginBottom: "30px",
  },
  badgeContainer: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    background: "rgba(255, 255, 255, 0.15)",
    padding: "10px 20px",
    borderRadius: "50px",
    backdropFilter: "blur(10px)",
    border: "1px solid rgba(255, 255, 255, 0.2)",
  },
  badgeText: {
    color: "rgba(255, 255, 255, 0.95)",
    fontSize: "14px",
    fontWeight: "500",
  },
  decorativeCircle1: {
    position: "absolute",
    width: "350px",
    height: "350px",
    borderRadius: "50%",
    background: "rgba(255, 255, 255, 0.08)",
    top: "-120px",
    left: "-120px",
    border: "40px solid rgba(255, 255, 255, 0.05)",
  },
  decorativeCircle2: {
    position: "absolute",
    width: "450px",
    height: "450px",
    borderRadius: "50%",
    background: "rgba(255, 255, 255, 0.06)",
    bottom: "-180px",
    right: "-180px",
  },
  decorativeLine: {
    position: "absolute",
    width: "200px",
    height: "2px",
    background: "rgba(255, 255, 255, 0.2)",
    top: "50%",
    right: "0",
    transform: "translateY(-50%)",
  },
  rightPanel: {
    flex: 1,
    background: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px",
    position: "relative",
  },
  backButton: {
    position: "absolute",
    top: "32px",
    right: "32px",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    color: "#64748b",
    background: "transparent",
    border: "none",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "600",
    padding: "8px 16px",
    borderRadius: "8px",
    transition: "all 0.2s ease",
  },
  formContainer: {
    width: "100%",
    maxWidth: "460px",
  },
  header: {
    marginBottom: "40px",
    textAlign: "center",
  },
  headerBadge: {
    width: "56px",
    height: "56px",
    background: "linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)",
    borderRadius: "14px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 20px",
  },
  title: {
    fontSize: "34px",
    fontWeight: "700",
    color: "#1e293b",
    marginBottom: "10px",
    letterSpacing: "-0.5px",
  },
  subtitle: {
    fontSize: "15px",
    color: "#64748b",
    fontWeight: "400",
    lineHeight: "1.6",
  },
  form: {
    width: "100%",
  },
  inputGroup: {
    marginBottom: "24px",
  },
  label: {
    display: "block",
    fontSize: "14px",
    fontWeight: "600",
    color: "#334155",
    marginBottom: "8px",
  },
  inputWrapper: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    border: "2px solid #e2e8f0",
    borderRadius: "10px",
    transition: "all 0.3s ease",
    background: "#f8fafc",
  },
  inputWrapperFocused: {
    borderColor: "#e63946",
    background: "#fff",
    boxShadow: "0 0 0 4px rgba(230, 57, 70, 0.1)",
  },
  icon: {
    position: "absolute",
    left: "14px",
    transition: "color 0.3s ease",
  },
  input: {
    width: "100%",
    padding: "14px 14px 14px 46px",
    border: "none",
    borderRadius: "10px",
    fontSize: "15px",
    color: "#1e293b",
    background: "transparent",
    outline: "none",
  },
  optionsRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },
  rememberMe: {
    display: "flex",
    alignItems: "center",
    cursor: "pointer",
  },
  checkbox: {
    width: "18px",
    height: "18px",
    marginRight: "8px",
    cursor: "pointer",
    accentColor: "#e63946",
  },
  rememberText: {
    fontSize: "14px",
    color: "#64748b",
  },
  forgotPassword: {
    fontSize: "14px",
    color: "#e63946",
    textDecoration: "none",
    fontWeight: "500",
    transition: "color 0.3s ease",
  },
  securityNotice: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    background: "#f1f5f9",
    padding: "12px 16px",
    borderRadius: "8px",
    marginBottom: "24px",
    border: "1px solid #e2e8f0",
  },
  securityText: {
    fontSize: "13px",
    color: "#64748b",
    fontWeight: "500",
  },
  button: {
    width: "100%",
    padding: "16px",
    background: "linear-gradient(135deg, #e63946 0%, #d62839 100%)",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 12px rgba(230, 57, 70, 0.3)",
  },
  footer: {
    marginTop: "32px",
    textAlign: "center",
  },
  footerText: {
    fontSize: "14px",
    color: "#64748b",
    marginBottom: "8px",
  },
  footerLink: {
    color: "#e63946",
    textDecoration: "none",
    fontWeight: "500",
    transition: "color 0.3s ease",
  },
  footerSubtext: {
    fontSize: "13px",
    color: "#94a3b8",
    marginTop: "8px",
  },
  adminLink: {
    color: "#64748b",
    textDecoration: "none",
    fontWeight: "500",
    transition: "color 0.3s ease",
  },
};

// Add hover effects
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement("style");
  styleSheet.textContent = `
    button:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(230, 57, 70, 0.4) !important;
    }
    a:hover {
      color: #c62e39 !important;
    }
  `;
  document.head.appendChild(styleSheet);
}

export default TeacherLogin;