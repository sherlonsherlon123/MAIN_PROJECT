import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { GraduationCap, Lock, Mail, Shield, ArrowLeft } from "lucide-react";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [focusedField, setFocusedField] = useState(null);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5001/api/auth/login", {
        email,
        password,
        role: "admin",
      });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      localStorage.setItem("name", res.data.name);
      localStorage.setItem("userId", res.data.userId);
      navigate("/admin-dashboard");
    } catch (err) {
      alert("Invalid credentials");
    }
  };

  return (
    <div style={styles.container}>
      {/* Left Side - Education Branding */}
      <div style={styles.leftPanel}>
        <div style={styles.brandingContent}>
          <div style={styles.logoContainer}>
            <GraduationCap size={56} color="#dc2626" strokeWidth={2.5} />
          </div>
          <h1 style={styles.brandTitle}>Education Portal</h1>
          <p style={styles.brandSubtitle}>
            Administrator Control Center
          </p>
          <p style={styles.brandDescription}>
            Empowering educators and students through innovative learning management
          </p>

          {/* Feature List */}
          <div style={styles.featureList}>
            <div style={styles.featureItem}>
              <div style={styles.featureIcon}>✓</div>
              <span style={styles.featureText}>Manage User Registrations</span>
            </div>
            <div style={styles.featureItem}>
              <div style={styles.featureIcon}>✓</div>
              <span style={styles.featureText}>Monitor Academic Activities</span>
            </div>
            <div style={styles.featureItem}>
              <div style={styles.featureIcon}>✓</div>
              <span style={styles.featureText}>Secure Access Control</span>
            </div>
          </div>

          <div style={styles.decorativeCircle1}></div>
          <div style={styles.decorativeCircle2}></div>
          <div style={styles.decorativeCircle3}></div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div style={styles.rightPanel}>
        {/* Back Button */}
        <button
          onClick={() => navigate("/")}
          style={styles.backButton}
          aria-label="Back to Home"
        >
          <ArrowLeft size={20} />
          <span>Back to Home</span>
        </button>

        <div style={styles.formContainer}>
          {/* Security Badge */}
          <div style={styles.securityBadge}>
            <Shield size={20} color="#dc2626" />
            <span style={styles.securityText}>Secure Admin Access</span>
          </div>

          <div style={styles.header}>
            <h2 style={styles.title}>Administrator Login</h2>
            <p style={styles.subtitle}>Enter your credentials to access the admin dashboard</p>
          </div>

          <form style={styles.form} onSubmit={handleLogin}>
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
                  color={focusedField === "email" ? "#dc2626" : "#cbd5e1"}
                  style={styles.icon}
                />
                <input
                  type="email"
                  placeholder="admin@educationportal.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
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
                  color={focusedField === "password" ? "#dc2626" : "#cbd5e1"}
                  style={styles.icon}
                />
                <input
                  type="password"
                  placeholder="Enter your secure password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setFocusedField("password")}
                  onBlur={() => setFocusedField(null)}
                  required
                  style={styles.input}
                />
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div style={styles.optionsRow}>
              <label style={styles.checkboxLabel}>
                <input type="checkbox" style={styles.checkbox} />
                <span style={styles.checkboxText}>Remember me</span>
              </label>
              <a href="#" style={styles.forgotLink}>Forgot password?</a>
            </div>

            {/* Submit Button */}
            <button type="submit" style={styles.button}>
              Sign In to Dashboard
            </button>
          </form>

          {/* Footer */}
          <div style={styles.footer}>
            <div style={styles.divider}>
              <span style={styles.dividerText}>Authorized Personnel Only</span>
            </div>
            <p style={styles.footerText}>
              Protected by advanced security protocols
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
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },

  // Left Panel - Education Branding
  leftPanel: {
    flex: 1,
    background: "linear-gradient(135deg, #dc2626 0%, #b91c1c 50%, #991b1b 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    overflow: "hidden",
    padding: "60px 40px",
  },
  brandingContent: {
    textAlign: "center",
    zIndex: 1,
    maxWidth: "500px",
  },
  logoContainer: {
    width: "100px",
    height: "100px",
    background: "rgba(255, 255, 255, 0.95)",
    borderRadius: "24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 24px",
    boxShadow: "0 8px 32px rgba(0, 0, 0, 0.15)",
    border: "3px solid rgba(255, 255, 255, 0.5)",
  },
  brandTitle: {
    fontSize: "42px",
    fontWeight: "800",
    color: "#fff",
    marginBottom: "12px",
    letterSpacing: "-0.5px",
    textShadow: "0 2px 10px rgba(0, 0, 0, 0.2)",
  },
  brandSubtitle: {
    fontSize: "20px",
    color: "#fecaca",
    fontWeight: "600",
    marginBottom: "16px",
    letterSpacing: "0.5px",
  },
  brandDescription: {
    fontSize: "15px",
    color: "rgba(255, 255, 255, 0.9)",
    fontWeight: "300",
    lineHeight: "1.6",
    marginBottom: "40px",
    maxWidth: "400px",
    margin: "0 auto 40px",
  },

  // Feature List
  featureList: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    alignItems: "flex-start",
    maxWidth: "320px",
    margin: "0 auto",
  },
  featureItem: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  featureIcon: {
    width: "28px",
    height: "28px",
    background: "rgba(255, 255, 255, 0.2)",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontSize: "14px",
    fontWeight: "bold",
    flexShrink: 0,
  },
  featureText: {
    color: "rgba(255, 255, 255, 0.95)",
    fontSize: "15px",
    fontWeight: "400",
    textAlign: "left",
  },

  // Decorative Elements
  decorativeCircle1: {
    position: "absolute",
    width: "400px",
    height: "400px",
    borderRadius: "50%",
    background: "rgba(255, 255, 255, 0.05)",
    top: "-100px",
    left: "-100px",
    border: "1px solid rgba(255, 255, 255, 0.1)",
  },
  decorativeCircle2: {
    position: "absolute",
    width: "600px",
    height: "600px",
    borderRadius: "50%",
    background: "rgba(255, 255, 255, 0.03)",
    bottom: "-150px",
    right: "-150px",
    border: "1px solid rgba(255, 255, 255, 0.08)",
  },
  decorativeCircle3: {
    position: "absolute",
    width: "200px",
    height: "200px",
    borderRadius: "50%",
    background: "rgba(255, 255, 255, 0.04)",
    top: "50%",
    right: "-50px",
  },

  // Right Panel - Login Form
  rightPanel: {
    flex: 1,
    background: "linear-gradient(135deg, #fef2f2 0%, #ffffff 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px",
    position: "relative", // Added for back button positioning
  },
  backButton: {
    position: "absolute",
    top: "32px",
    right: "32px", // Changed to right for better balance with the form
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
    background: "white",
    padding: "48px",
    borderRadius: "16px",
    boxShadow: "0 4px 24px rgba(220, 38, 38, 0.08)",
    border: "1px solid #fee2e2",
  },

  // Security Badge
  securityBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    padding: "8px 16px",
    background: "linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)",
    borderRadius: "8px",
    marginBottom: "24px",
    border: "1px solid #fecaca",
  },
  securityText: {
    fontSize: "13px",
    fontWeight: "600",
    color: "#dc2626",
    letterSpacing: "0.3px",
  },

  // Header
  header: {
    marginBottom: "32px",
  },
  title: {
    fontSize: "28px",
    fontWeight: "700",
    color: "#1f2937",
    marginBottom: "8px",
    letterSpacing: "-0.3px",
  },
  subtitle: {
    fontSize: "15px",
    color: "#64748b",
    fontWeight: "400",
    lineHeight: "1.5",
  },

  // Form
  form: {
    width: "100%",
  },
  inputGroup: {
    marginBottom: "20px",
  },
  label: {
    display: "block",
    fontSize: "14px",
    fontWeight: "600",
    color: "#1f2937",
    marginBottom: "8px",
  },
  inputWrapper: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    border: "2px solid #fee2e2",
    borderRadius: "10px",
    transition: "all 0.3s ease",
    background: "#fef2f2",
  },
  inputWrapperFocused: {
    borderColor: "#dc2626",
    background: "#fff",
    boxShadow: "0 0 0 4px rgba(220, 38, 38, 0.1)",
  },
  icon: {
    position: "absolute",
    left: "16px",
    transition: "color 0.3s ease",
  },
  input: {
    width: "100%",
    padding: "14px 16px 14px 48px",
    border: "none",
    borderRadius: "10px",
    fontSize: "15px",
    color: "#1f2937",
    background: "transparent",
    outline: "none",
    fontWeight: "400",
  },

  // Options Row
  optionsRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "24px",
  },
  checkboxLabel: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    cursor: "pointer",
  },
  checkbox: {
    width: "16px",
    height: "16px",
    cursor: "pointer",
    accentColor: "#dc2626",
  },
  checkboxText: {
    fontSize: "14px",
    color: "#64748b",
    fontWeight: "400",
  },
  forgotLink: {
    fontSize: "14px",
    color: "#dc2626",
    textDecoration: "none",
    fontWeight: "600",
    transition: "color 0.2s",
  },

  // Button
  button: {
    width: "100%",
    padding: "16px",
    background: "linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 16px rgba(220, 38, 38, 0.25)",
    letterSpacing: "0.3px",
  },

  // Footer
  footer: {
    marginTop: "32px",
  },
  divider: {
    position: "relative",
    textAlign: "center",
    marginBottom: "16px",
  },
  dividerText: {
    fontSize: "12px",
    color: "#94a3b8",
    fontWeight: "500",
    textTransform: "uppercase",
    letterSpacing: "1px",
    padding: "0 12px",
    background: "white",
    position: "relative",
    zIndex: 1,
  },
  footerText: {
    fontSize: "13px",
    color: "#94a3b8",
    textAlign: "center",
    margin: "0",
  },
};

// Add hover and focus effects
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement("style");
  styleSheet.textContent = `
    button:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 24px rgba(220, 38, 38, 0.35) !important;
    }
    button:active {
      transform: translateY(0);
    }
    a:hover {
      color: #b91c1c !important;
    }
    input::placeholder {
      color: #cbd5e1;
    }
  `;
  document.head.appendChild(styleSheet);
}

export default AdminLogin;