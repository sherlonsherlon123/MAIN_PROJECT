import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      {/* Background Pattern */}
      <div style={styles.backgroundPattern}>
        <div style={styles.patternOverlay}></div>
      </div>

      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerContent}>
          <div style={styles.logo}>
            <div style={styles.logoIcon}>
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <rect width="40" height="40" rx="8" fill="#DC2626"/>
                <path d="M20 10L28 15V25L20 30L12 25V15L20 10Z" fill="white"/>
                <path d="M20 18V22M16 20H24" stroke="#DC2626" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <div style={styles.logoTextContainer}>
              <span style={styles.logoText}>EduManage</span>
              <span style={styles.logoSubtext}>Student Management System</span>
            </div>
          </div>
          <button
            style={styles.adminButton}
            onClick={() => navigate("/admin-login")}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#DC2626";
              e.currentTarget.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = "#DC2626";
            }}
          >
            <span style={styles.adminIcon}>⚙</span>
            Admin Portal
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main style={styles.mainContent}>
        {/* Hero Section */}
        <div style={styles.heroSection}>
          <div style={styles.badge}>
            <span style={styles.badgeText}>Welcome to EduManage</span>
          </div>
          <h1 style={styles.title}>
            Transforming Education Through
            <span style={styles.titleHighlight}> Smart Management</span>
          </h1>
          <p style={styles.subtitle}>
            A comprehensive platform designed to streamline academic operations, enhance collaboration,
            and empower educators and students to achieve excellence together.
          </p>
        </div>

        {/* Login Cards */}
        <div style={styles.loginCards}>
          {/* Student Card */}
          <div 
            style={styles.card}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)";
              e.currentTarget.style.boxShadow = "0 20px 60px rgba(220, 38, 38, 0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 10px 40px rgba(0,0,0,0.08)";
            }}
          >
            <div style={styles.cardIconWrapper}>
              <div style={styles.cardIcon}>🎓</div>
            </div>
            <h2 style={styles.cardTitle}>Student Portal</h2>
            <p style={styles.cardDescription}>
              Access your personalized dashboard to view courses, track assignments, 
              check grades, and connect with your educational journey.
            </p>
            <ul style={styles.featureList}>
              <li style={styles.featureItem}>📚 Course Materials</li>
              <li style={styles.featureItem}>📊 Grade Tracking</li>
              <li style={styles.featureItem}>📅 Academic Calendar</li>
            </ul>
            <button
              style={styles.primaryButton}
              onClick={() => navigate("/student-login")}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#B91C1C";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#DC2626";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              Access Student Portal
              <span style={styles.buttonArrow}>→</span>
            </button>
          </div>

          {/* Teacher Card */}
          <div 
            style={styles.card}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)";
              e.currentTarget.style.boxShadow = "0 20px 60px rgba(220, 38, 38, 0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 10px 40px rgba(0,0,0,0.08)";
            }}
          >
            <div style={styles.cardIconWrapper}>
              <div style={styles.cardIcon}>👨‍🏫</div>
            </div>
            <h2 style={styles.cardTitle}>Teacher Portal</h2>
            <p style={styles.cardDescription}>
              Manage your classes efficiently with tools for attendance, grading, 
              assignments, and student performance analytics.
            </p>
            <ul style={styles.featureList}>
              <li style={styles.featureItem}>📝 Assignment Creation</li>
              <li style={styles.featureItem}>✓ Attendance Management</li>
              <li style={styles.featureItem}>📈 Performance Analytics</li>
            </ul>
            <button
              style={styles.primaryButton}
              onClick={() => navigate("/teacher-login")}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#B91C1C";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#DC2626";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              Access Teacher Portal
              <span style={styles.buttonArrow}>→</span>
            </button>
          </div>
        </div>

        {/* Features Section */}
        <div style={styles.featuresSection}>
          <h3 style={styles.featuresTitle}>Why Choose EduManage?</h3>
          <div style={styles.features}>
            <div style={styles.feature}>
              <div style={styles.featureIconBox}>
                <span style={styles.featureIcon}>🔐</span>
              </div>
              <h4 style={styles.featureTitle}>Secure & Reliable</h4>
              <p style={styles.featureDesc}>Enterprise-grade security protecting your academic data</p>
            </div>
            <div style={styles.feature}>
              <div style={styles.featureIconBox}>
                <span style={styles.featureIcon}>⚡</span>
              </div>
              <h4 style={styles.featureTitle}>Real-Time Updates</h4>
              <p style={styles.featureDesc}>Instant notifications and live progress tracking</p>
            </div>
            <div style={styles.feature}>
              <div style={styles.featureIconBox}>
                <span style={styles.featureIcon}>📱</span>
              </div>
              <h4 style={styles.featureTitle}>Mobile Friendly</h4>
              <p style={styles.featureDesc}>Access from any device, anywhere, anytime</p>
            </div>
            <div style={styles.feature}>
              <div style={styles.featureIconBox}>
                <span style={styles.featureIcon}>🎯</span>
              </div>
              <h4 style={styles.featureTitle}>Goal Oriented</h4>
              <p style={styles.featureDesc}>Track progress and achieve educational milestones</p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.footerContent}>
          <div style={styles.footerSection}>
            <div style={styles.footerLogo}>
              <div style={styles.logoIcon}>
                <svg width="32" height="32" viewBox="0 0 40 40" fill="none">
                  <rect width="40" height="40" rx="8" fill="#DC2626"/>
                  <path d="M20 10L28 15V25L20 30L12 25V15L20 10Z" fill="white"/>
                </svg>
              </div>
              <span style={styles.footerLogoText}>EduManage</span>
            </div>
            <p style={styles.footerTagline}>
              Empowering education through innovation
            </p>
          </div>
          <div style={styles.footerDivider}></div>
          <p style={styles.footerText}>
            © 2025 EduManage - Student Management System. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

const styles = {
  page: {
    minHeight: "100vh",
    width: "100vw",
    backgroundColor: "#FFFFFF",
    position: "relative",
    display: "flex",
    flexDirection: "column",
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },

  backgroundPattern: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "500px",
    background: "linear-gradient(135deg, #FEE2E2 0%, #FECACA 50%, #FEE2E2 100%)",
    zIndex: 0,
  },

  patternOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundImage: `radial-gradient(circle at 20px 20px, rgba(220, 38, 38, 0.05) 1px, transparent 1px)`,
    backgroundSize: "40px 40px",
  },

  header: {
    position: "relative",
    zIndex: 10,
    padding: "24px 40px",
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    backdropFilter: "blur(10px)",
    borderBottom: "1px solid rgba(220, 38, 38, 0.1)",
  },

  headerContent: {
    maxWidth: "1280px",
    margin: "0 auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  logo: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
  },

  logoIcon: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  logoTextContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "2px",
  },

  logoText: {
    fontSize: "24px",
    fontWeight: "700",
    color: "#1F2937",
    letterSpacing: "-0.5px",
  },

  logoSubtext: {
    fontSize: "11px",
    fontWeight: "500",
    color: "#6B7280",
    letterSpacing: "0.5px",
    textTransform: "uppercase",
  },

  adminButton: {
    padding: "12px 24px",
    borderRadius: "10px",
    border: "2px solid #DC2626",
    background: "transparent",
    color: "#DC2626",
    cursor: "pointer",
    fontSize: "15px",
    fontWeight: "600",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    transition: "all 0.3s ease",
  },

  adminIcon: {
    fontSize: "18px",
  },

  mainContent: {
    position: "relative",
    zIndex: 10,
    flex: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "60px 20px",
    maxWidth: "1280px",
    margin: "0 auto",
    width: "100%",
  },

  heroSection: {
    textAlign: "center",
    marginBottom: "70px",
    maxWidth: "900px",
  },

  badge: {
    display: "inline-block",
    padding: "8px 20px",
    borderRadius: "50px",
    background: "rgba(220, 38, 38, 0.1)",
    border: "1px solid rgba(220, 38, 38, 0.2)",
    marginBottom: "24px",
  },

  badgeText: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#DC2626",
    letterSpacing: "0.3px",
  },

  title: {
    fontSize: "clamp(36px, 5vw, 56px)",
    fontWeight: "800",
    color: "#1F2937",
    marginBottom: "24px",
    lineHeight: "1.2",
    letterSpacing: "-1.5px",
  },

  titleHighlight: {
    color: "#DC2626",
    display: "inline-block",
  },

  subtitle: {
    fontSize: "clamp(16px, 2.5vw, 18px)",
    color: "#4B5563",
    fontWeight: "400",
    lineHeight: "1.7",
    maxWidth: "700px",
    margin: "0 auto",
  },

  loginCards: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: "40px",
    width: "100%",
    maxWidth: "1000px",
    marginBottom: "80px",
  },

  card: {
    background: "#FFFFFF",
    padding: "48px 36px",
    borderRadius: "20px",
    textAlign: "center",
    boxShadow: "0 10px 40px rgba(0,0,0,0.08)",
    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
    border: "1px solid rgba(220, 38, 38, 0.08)",
    position: "relative",
    overflow: "hidden",
  },

  cardIconWrapper: {
    width: "80px",
    height: "80px",
    margin: "0 auto 24px",
    borderRadius: "20px",
    background: "linear-gradient(135deg, #FEE2E2 0%, #FECACA 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },

  cardIcon: {
    fontSize: "40px",
  },

  cardTitle: {
    fontSize: "26px",
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: "16px",
    letterSpacing: "-0.5px",
  },

  cardDescription: {
    fontSize: "15px",
    color: "#6B7280",
    marginBottom: "28px",
    lineHeight: "1.7",
  },

  featureList: {
    listStyle: "none",
    padding: 0,
    margin: "0 0 32px 0",
    textAlign: "left",
  },

  featureItem: {
    fontSize: "14px",
    color: "#4B5563",
    padding: "10px 0",
    borderBottom: "1px solid rgba(220, 38, 38, 0.08)",
    fontWeight: "500",
  },

  primaryButton: {
    padding: "16px 32px",
    fontSize: "16px",
    fontWeight: "600",
    border: "none",
    borderRadius: "12px",
    background: "#DC2626",
    color: "#FFFFFF",
    cursor: "pointer",
    width: "100%",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 20px rgba(220, 38, 38, 0.3)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
  },

  buttonArrow: {
    fontSize: "18px",
    transition: "transform 0.3s ease",
  },

  featuresSection: {
    width: "100%",
    maxWidth: "1200px",
    textAlign: "center",
  },

  featuresTitle: {
    fontSize: "32px",
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: "50px",
    letterSpacing: "-0.5px",
  },

  features: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "30px",
  },

  feature: {
    padding: "32px 24px",
    background: "#FFFFFF",
    borderRadius: "16px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
    border: "1px solid rgba(220, 38, 38, 0.08)",
    transition: "all 0.3s ease",
  },

  featureIconBox: {
    width: "60px",
    height: "60px",
    margin: "0 auto 20px",
    borderRadius: "14px",
    background: "linear-gradient(135deg, #FEE2E2 0%, #FECACA 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  featureIcon: {
    fontSize: "28px",
  },

  featureTitle: {
    fontSize: "18px",
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: "10px",
  },

  featureDesc: {
    fontSize: "14px",
    color: "#6B7280",
    lineHeight: "1.6",
    margin: 0,
  },

  footer: {
    padding: "40px 20px",
    background: "#FAFAFA",
    borderTop: "1px solid rgba(220, 38, 38, 0.1)",
    marginTop: "auto",
  },

  footerContent: {
    maxWidth: "1280px",
    margin: "0 auto",
    textAlign: "center",
  },

  footerSection: {
    marginBottom: "24px",
  },

  footerLogo: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "12px",
    marginBottom: "12px",
  },

  footerLogoText: {
    fontSize: "20px",
    fontWeight: "700",
    color: "#1F2937",
  },

  footerTagline: {
    fontSize: "14px",
    color: "#6B7280",
    margin: "0",
  },

  footerDivider: {
    height: "1px",
    background: "rgba(220, 38, 38, 0.1)",
    margin: "24px auto",
    maxWidth: "600px",
  },

  footerText: {
    fontSize: "14px",
    color: "#9CA3AF",
    margin: 0,
  },
};

export default Home;