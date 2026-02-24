import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { GraduationCap, User, Mail, Lock, Hash, BookOpen, Phone, Award } from "lucide-react";

const TeacherRegister = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        teacherId: "",
        className: "",
        phone: "",
        role: "teacher",
    });
    const [focusedField, setFocusedField] = useState(null);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post("http://localhost:5001/api/auth/register", formData);
            alert("Registration successful! Sending login request to admin... Please wait for admin approval.");
            navigate("/teacher-login");
        } catch (err) {
            alert("Error registering user. Email might be taken.");
        }
    };

    return (
        <div style={styles.container}>
            {/* Left Panel - Branding */}
            <div style={styles.leftPanel}>
                <div style={styles.brandingContent}>
                    <div style={styles.logoContainer}>
                        <GraduationCap size={48} color="#dc2626" strokeWidth={2.5} />
                    </div>
                    <h1 style={styles.brandTitle}>Join Our Faculty</h1>
                    <h2 style={styles.brandSubtitle}>Education Portal</h2>
                    <p style={styles.brandDescription}>
                        Become part of our distinguished faculty and shape the future of education. Register to access our comprehensive teaching platform.
                    </p>

                    <div style={styles.benefitsList}>
                        <div style={styles.benefitItem}>
                            <div style={styles.benefitIcon}>✓</div>
                            <span style={styles.benefitText}>Manage courses & student progress</span>
                        </div>
                        <div style={styles.benefitItem}>
                            <div style={styles.benefitIcon}>✓</div>
                            <span style={styles.benefitText}>Access teaching resources</span>
                        </div>
                        <div style={styles.benefitItem}>
                            <div style={styles.benefitIcon}>✓</div>
                            <span style={styles.benefitText}>Collaborate with colleagues</span>
                        </div>
                        <div style={styles.benefitItem}>
                            <div style={styles.benefitIcon}>✓</div>
                            <span style={styles.benefitText}>Track academic performance</span>
                        </div>
                    </div>

                    <div style={styles.decorativeCircle1}></div>
                    <div style={styles.decorativeCircle2}></div>
                    <div style={styles.decorativeCircle3}></div>
                </div>
            </div>

            {/* Right Panel - Registration Form */}
            <div style={styles.rightPanel}>
                <div style={styles.formContainer}>
                    {/* Header */}
                    <div style={styles.header}>
                        <div style={styles.headerBadge}>
                            <Award size={18} color="#dc2626" />
                            <span style={styles.badgeText}>Faculty Registration</span>
                        </div>
                        <h2 style={styles.title}>Create Educator Account</h2>
                        <p style={styles.subtitle}>Register to join our teaching community</p>
                    </div>

                    <form onSubmit={handleSubmit} style={styles.form}>
                        {/* Personal Information Section */}
                        <div style={styles.sectionHeader}>
                            <div style={styles.sectionLine}></div>
                            <span style={styles.sectionTitle}>Personal Information</span>
                            <div style={styles.sectionLine}></div>
                        </div>

                        {/* Full Name */}
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Full Name</label>
                            <div
                                style={{
                                    ...styles.inputWrapper,
                                    ...(focusedField === "name" ? styles.inputWrapperFocused : {}),
                                }}
                            >
                                <User
                                    size={20}
                                    color={focusedField === "name" ? "#dc2626" : "#cbd5e1"}
                                    style={styles.icon}
                                />
                                <input
                                    name="name"
                                    placeholder="Enter your full name"
                                    onChange={handleChange}
                                    onFocus={() => setFocusedField("name")}
                                    onBlur={() => setFocusedField(null)}
                                    required
                                    style={styles.input}
                                />
                            </div>
                        </div>

                        {/* Email */}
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
                                    name="email"
                                    type="email"
                                    placeholder="your.email@institution.edu"
                                    onChange={handleChange}
                                    onFocus={() => setFocusedField("email")}
                                    onBlur={() => setFocusedField(null)}
                                    required
                                    style={styles.input}
                                />
                            </div>
                        </div>

                        {/* Password */}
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
                                    name="password"
                                    type="password"
                                    placeholder="Create a strong password"
                                    onChange={handleChange}
                                    onFocus={() => setFocusedField("password")}
                                    onBlur={() => setFocusedField(null)}
                                    required
                                    style={styles.input}
                                />
                            </div>
                        </div>

                        {/* Phone */}
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Phone Number</label>
                            <div
                                style={{
                                    ...styles.inputWrapper,
                                    ...(focusedField === "phone" ? styles.inputWrapperFocused : {}),
                                }}
                            >
                                <Phone
                                    size={20}
                                    color={focusedField === "phone" ? "#dc2626" : "#cbd5e1"}
                                    style={styles.icon}
                                />
                                <input
                                    name="phone"
                                    placeholder="Your contact number"
                                    onChange={handleChange}
                                    onFocus={() => setFocusedField("phone")}
                                    onBlur={() => setFocusedField(null)}
                                    required
                                    style={styles.input}
                                />
                            </div>
                        </div>

                        {/* Professional Information Section */}
                        <div style={styles.sectionHeader}>
                            <div style={styles.sectionLine}></div>
                            <span style={styles.sectionTitle}>Professional Details</span>
                            <div style={styles.sectionLine}></div>
                        </div>

                        {/* Teacher ID */}
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Teacher ID / Faculty Number</label>
                            <div
                                style={{
                                    ...styles.inputWrapper,
                                    ...(focusedField === "teacherId" ? styles.inputWrapperFocused : {}),
                                }}
                            >
                                <Hash
                                    size={20}
                                    color={focusedField === "teacherId" ? "#dc2626" : "#cbd5e1"}
                                    style={styles.icon}
                                />
                                <input
                                    name="teacherId"
                                    placeholder="Your unique faculty identifier"
                                    onChange={handleChange}
                                    onFocus={() => setFocusedField("teacherId")}
                                    onBlur={() => setFocusedField(null)}
                                    required
                                    style={styles.input}
                                />
                            </div>
                        </div>

                        {/* Department */}
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Department / Specialization</label>
                            <div
                                style={{
                                    ...styles.inputWrapper,
                                    ...(focusedField === "className" ? styles.inputWrapperFocused : {}),
                                }}
                            >
                                <BookOpen
                                    size={20}
                                    color={focusedField === "className" ? "#dc2626" : "#cbd5e1"}
                                    style={styles.icon}
                                />
                                <input
                                    name="className"
                                    placeholder="e.g., Computer Science, Mathematics"
                                    onChange={handleChange}
                                    onFocus={() => setFocusedField("className")}
                                    onBlur={() => setFocusedField(null)}
                                    required
                                    style={styles.input}
                                />
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button type="submit" style={styles.button}>
                            Create Educator Account
                        </button>

                        {/* Login Link */}
                        <div style={styles.footer}>
                            <p style={styles.footerText}>
                                Already registered?{" "}
                                <a href="/teacher-login" style={styles.link}>
                                    Sign in here
                                </a>
                            </p>
                        </div>
                    </form>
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

    // Left Panel - Branding
    leftPanel: {
        flex: "0 0 45%",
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
        width: "90px",
        height: "90px",
        background: "rgba(255, 255, 255, 0.95)",
        borderRadius: "20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        margin: "0 auto 24px",
        boxShadow: "0 8px 32px rgba(0, 0, 0, 0.15)",
        border: "3px solid rgba(255, 255, 255, 0.5)",
    },
    brandTitle: {
        fontSize: "32px",
        fontWeight: "700",
        color: "#fecaca",
        marginBottom: "8px",
        letterSpacing: "0.5px",
    },
    brandSubtitle: {
        fontSize: "38px",
        fontWeight: "800",
        color: "#fff",
        marginBottom: "20px",
        letterSpacing: "-0.5px",
        textShadow: "0 2px 10px rgba(0, 0, 0, 0.2)",
    },
    brandDescription: {
        fontSize: "15px",
        color: "rgba(255, 255, 255, 0.9)",
        fontWeight: "300",
        lineHeight: "1.7",
        marginBottom: "36px",
    },
    benefitsList: {
        display: "flex",
        flexDirection: "column",
        gap: "14px",
        alignItems: "flex-start",
        maxWidth: "360px",
        margin: "0 auto",
    },
    benefitItem: {
        display: "flex",
        alignItems: "center",
        gap: "12px",
    },
    benefitIcon: {
        width: "26px",
        height: "26px",
        background: "rgba(255, 255, 255, 0.2)",
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
        fontSize: "13px",
        fontWeight: "bold",
        flexShrink: 0,
    },
    benefitText: {
        color: "rgba(255, 255, 255, 0.95)",
        fontSize: "14px",
        fontWeight: "400",
        textAlign: "left",
    },
    decorativeCircle1: {
        position: "absolute",
        width: "350px",
        height: "350px",
        borderRadius: "50%",
        background: "rgba(255, 255, 255, 0.05)",
        top: "-80px",
        left: "-80px",
        border: "1px solid rgba(255, 255, 255, 0.1)",
    },
    decorativeCircle2: {
        position: "absolute",
        width: "500px",
        height: "500px",
        borderRadius: "50%",
        background: "rgba(255, 255, 255, 0.03)",
        bottom: "-120px",
        right: "-120px",
        border: "1px solid rgba(255, 255, 255, 0.08)",
    },
    decorativeCircle3: {
        position: "absolute",
        width: "200px",
        height: "200px",
        borderRadius: "50%",
        background: "rgba(255, 255, 255, 0.04)",
        top: "40%",
        left: "-60px",
    },

    // Right Panel - Form
    rightPanel: {
        flex: "1",
        background: "linear-gradient(135deg, #fef2f2 0%, #ffffff 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px",
        overflowY: "auto",
    },
    formContainer: {
        width: "100%",
        maxWidth: "520px",
        background: "white",
        padding: "40px",
        borderRadius: "16px",
        boxShadow: "0 4px 24px rgba(220, 38, 38, 0.08)",
        border: "1px solid #fee2e2",
    },

    // Header
    header: {
        marginBottom: "32px",
        textAlign: "center",
    },
    headerBadge: {
        display: "inline-flex",
        alignItems: "center",
        gap: "8px",
        padding: "8px 16px",
        background: "linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)",
        borderRadius: "8px",
        marginBottom: "16px",
        border: "1px solid #fecaca",
    },
    badgeText: {
        fontSize: "13px",
        fontWeight: "600",
        color: "#dc2626",
        letterSpacing: "0.3px",
    },
    title: {
        fontSize: "26px",
        fontWeight: "700",
        color: "#1f2937",
        marginBottom: "8px",
        letterSpacing: "-0.3px",
    },
    subtitle: {
        fontSize: "14px",
        color: "#64748b",
        fontWeight: "400",
    },

    // Form
    form: {
        width: "100%",
    },

    // Section Headers
    sectionHeader: {
        display: "flex",
        alignItems: "center",
        gap: "12px",
        marginBottom: "20px",
        marginTop: "8px",
    },
    sectionLine: {
        flex: 1,
        height: "1px",
        background: "linear-gradient(to right, transparent, #fecaca, transparent)",
    },
    sectionTitle: {
        fontSize: "12px",
        fontWeight: "700",
        color: "#dc2626",
        textTransform: "uppercase",
        letterSpacing: "1px",
        whiteSpace: "nowrap",
    },

    // Input Groups
    inputGroup: {
        marginBottom: "18px",
    },
    label: {
        display: "block",
        fontSize: "13px",
        fontWeight: "600",
        color: "#1f2937",
        marginBottom: "6px",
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
        left: "14px",
        transition: "color 0.3s ease",
    },
    input: {
        width: "100%",
        padding: "12px 14px 12px 44px",
        border: "none",
        borderRadius: "10px",
        fontSize: "14px",
        color: "#1f2937",
        background: "transparent",
        outline: "none",
        fontWeight: "400",
    },

    // Button
    button: {
        width: "100%",
        padding: "14px",
        background: "linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)",
        color: "#fff",
        border: "none",
        borderRadius: "10px",
        fontSize: "15px",
        fontWeight: "600",
        cursor: "pointer",
        transition: "all 0.3s ease",
        boxShadow: "0 4px 16px rgba(220, 38, 38, 0.25)",
        letterSpacing: "0.3px",
        marginTop: "8px",
    },

    // Footer
    footer: {
        marginTop: "24px",
        textAlign: "center",
    },
    footerText: {
        fontSize: "14px",
        color: "#64748b",
        margin: 0,
    },
    link: {
        color: "#dc2626",
        textDecoration: "none",
        fontWeight: "600",
        transition: "color 0.2s",
    },
};

// Add hover effects
if (typeof document !== "undefined") {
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

export default TeacherRegister;