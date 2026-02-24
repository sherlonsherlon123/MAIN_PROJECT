import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { GraduationCap, User, Mail, Lock, Hash, BookOpen, Phone, Calendar } from "lucide-react";

const StudentRegister = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        registerNumber: "",
        className: "1 BCA A",
        semester: 1,
        phone: "",
        role: "student",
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
            navigate("/student-login");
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
                    <h1 style={styles.brandTitle}>Welcome to</h1>
                    <h2 style={styles.brandSubtitle}>Education Portal</h2>
                    <p style={styles.brandDescription}>
                        Join our community of learners and unlock your potential. Register now to access quality education and resources.
                    </p>

                    <div style={styles.benefitsList}>
                        <div style={styles.benefitItem}>
                            <div style={styles.benefitIcon}>✓</div>
                            <span style={styles.benefitText}>Access to course materials</span>
                        </div>
                        <div style={styles.benefitItem}>
                            <div style={styles.benefitIcon}>✓</div>
                            <span style={styles.benefitText}>Track your academic progress</span>
                        </div>
                        <div style={styles.benefitItem}>
                            <div style={styles.benefitIcon}>✓</div>
                            <span style={styles.benefitText}>Connect with educators</span>
                        </div>
                    </div>

                    <div style={styles.decorativeCircle1}></div>
                    <div style={styles.decorativeCircle2}></div>
                </div>
            </div>

            {/* Right Panel - Registration Form */}
            <div style={styles.rightPanel}>
                <div style={styles.formContainer}>
                    {/* Header */}
                    <div style={styles.header}>
                        <div style={styles.headerBadge}>
                            <User size={18} color="#dc2626" />
                            <span style={styles.badgeText}>Student Registration</span>
                        </div>
                        <h2 style={styles.title}>Create Your Account</h2>
                        <p style={styles.subtitle}>Fill in your details to get started</p>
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
                                    placeholder="your.email@example.com"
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

                        {/* Academic Information Section */}
                        <div style={styles.sectionHeader}>
                            <div style={styles.sectionLine}></div>
                            <span style={styles.sectionTitle}>Academic Details</span>
                            <div style={styles.sectionLine}></div>
                        </div>

                        {/* Register Number */}
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Register Number</label>
                            <div
                                style={{
                                    ...styles.inputWrapper,
                                    ...(focusedField === "registerNumber" ? styles.inputWrapperFocused : {}),
                                }}
                            >
                                <Hash
                                    size={20}
                                    color={focusedField === "registerNumber" ? "#dc2626" : "#cbd5e1"}
                                    style={styles.icon}
                                />
                                <input
                                    name="registerNumber"
                                    placeholder="Your registration number"
                                    onChange={handleChange}
                                    onFocus={() => setFocusedField("registerNumber")}
                                    onBlur={() => setFocusedField(null)}
                                    required
                                    style={styles.input}
                                />
                            </div>
                        </div>

                        {/* Department and Semester Row */}
                        <div style={styles.row}>
                            <div style={styles.halfWidth}>
                                <label style={styles.label}>Class</label>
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
                                    <select
                                        name="className"
                                        onChange={handleChange}
                                        onFocus={() => setFocusedField("className")}
                                        onBlur={() => setFocusedField(null)}
                                        required
                                        style={styles.select}
                                        value={formData.className}
                                    >
                                        {[
                                            "1 BCA A",
                                            "1 BCA B",
                                            "2 BCA A",
                                            "2 BCA B",
                                            "3 BCA A",
                                            "3 BCA B",
                                        ].map((cls) => (
                                            <option key={cls} value={cls}>
                                                {cls}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div style={styles.halfWidth}>
                                <label style={styles.label}>Semester</label>
                                <div
                                    style={{
                                        ...styles.inputWrapper,
                                        ...(focusedField === "semester" ? styles.inputWrapperFocused : {}),
                                    }}
                                >
                                    <Calendar
                                        size={20}
                                        color={focusedField === "semester" ? "#dc2626" : "#cbd5e1"}
                                        style={styles.icon}
                                    />
                                    <select
                                        name="semester"
                                        onChange={handleChange}
                                        onFocus={() => setFocusedField("semester")}
                                        onBlur={() => setFocusedField(null)}
                                        required
                                        style={styles.select}
                                        value={formData.semester}
                                    >
                                        {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                                            <option key={sem} value={sem}>
                                                Semester {sem}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button type="submit" style={styles.button}>
                            Create Account
                        </button>

                        {/* Login Link */}
                        <div style={styles.footer}>
                            <p style={styles.footerText}>
                                Already have an account?{" "}
                                <a href="/student-login" style={styles.link}>
                                    Sign in here
                                </a>
                            </p>
                        </div>
                    </form>
                </div>
            </div >
        </div >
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
        fontSize: "24px",
        fontWeight: "300",
        color: "#fecaca",
        marginBottom: "8px",
        letterSpacing: "1px",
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
        maxWidth: "340px",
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
    select: {
        width: "100%",
        padding: "12px 14px 12px 44px",
        border: "none",
        borderRadius: "10px",
        fontSize: "14px",
        color: "#1f2937",
        background: "transparent",
        outline: "none",
        fontWeight: "400",
        cursor: "pointer",
    },

    // Row Layout
    row: {
        display: "flex",
        gap: "12px",
        marginBottom: "18px",
    },
    halfWidth: {
        flex: 1,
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
    input::placeholder,
    select {
      color: #cbd5e1;
    }
  `;
    document.head.appendChild(styleSheet);
}

export default StudentRegister;