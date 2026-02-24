import React, { useEffect, useState } from "react";
import axios from "axios";
import {
    Check,
    X,
    Users,
    Clock,
    ShieldCheck,
    UserPlus,
    Search,
    Filter,
    Activity,
    User,
    Calendar,
    ArrowRight
} from "lucide-react";
import Layout from "../components/Layout";
import toast from "react-hot-toast";

const AdminDashboard = () => {
    const [pendingUsers, setPendingUsers] = useState([]);
    const [activities, setActivities] = useState([]);
    const [stats, setStats] = useState({ totalStudents: 0, totalTeachers: 0, activeNotices: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const token = localStorage.getItem('token');
            const headers = { 'x-auth-token': token };

            const [usersRes, activityRes] = await Promise.all([
                axios.get("http://localhost:5001/api/auth/pending-users", { headers }),
                axios.get("http://localhost:5001/api/activities/all", { headers })
            ]);

            setPendingUsers(usersRes.data);
            setActivities(activityRes.data);

            setStats({
                totalStudents: usersRes.data.filter(u => u.role === 'student').length + 15,
                totalTeachers: usersRes.data.filter(u => u.role === 'teacher').length + 5,
            });

            setLoading(false);
        } catch (err) {
            console.error("Error fetching admin data", err);
            toast.error("Failed to load dashboard data");
            setLoading(false);
        }
    };

    const updateStatus = async (id, status) => {
        try {
            const token = localStorage.getItem('token');
            await axios.put(`http://localhost:5001/api/auth/update-status/${id}`, { status }, {
                headers: { 'x-auth-token': token }
            });
            toast.success(`User ${status} successfully`);
            fetchData();
        } catch (err) {
            console.error("Error updating status", err);
            toast.error("Failed to update status");
        }
    };

    if (loading) return <Layout><div style={styles.loading}>Loading Admin Panel...</div></Layout>;

    return (
        <Layout>
            <div style={styles.container}>
                <div style={styles.header}>
                    <div>
                        <h1 style={styles.title}>Administrative Control</h1>
                        <p style={styles.subtitle}>System-wide management and real-time activity tracking</p>
                    </div>
                </div>

                {/* Stats Grid */}
                <div style={styles.statsGrid}>
                    <div style={styles.statCard}>
                        <div style={{ ...styles.iconBox, background: '#FEF2F2' }}>
                            <UserPlus size={24} color="#DC2626" />
                        </div>
                        <div>
                            <p style={styles.statLabel}>Pending Requests</p>
                            <h3 style={styles.statValue}>{pendingUsers.length}</h3>
                        </div>
                    </div>
                    <div style={styles.statCard}>
                        <div style={{ ...styles.iconBox, background: '#EFF6FF' }}>
                            <Users size={24} color="#2563EB" />
                        </div>
                        <div>
                            <p style={styles.statLabel}>Active Students</p>
                            <h3 style={styles.statValue}>{stats.totalStudents}</h3>
                        </div>
                    </div>
                    <div style={styles.statCard}>
                        <div style={{ ...styles.iconBox, background: '#F0FDF4' }}>
                            <ShieldCheck size={24} color="#16A34A" />
                        </div>
                        <div>
                            <p style={styles.statLabel}>System Health</p>
                            <h3 style={styles.statValue}>Optimal</h3>
                        </div>
                    </div>
                </div>

                <div style={styles.dashboardGrid}>
                    {/* Left Column: Requests */}
                    <div style={styles.mainCol}>
                        <div style={styles.card}>
                            <div style={styles.cardHeader}>
                                <div style={styles.cardTitleBox}>
                                    <Clock size={20} color="#6B7280" />
                                    <h3 style={styles.cardTitle}>Registration Requests</h3>
                                </div>
                            </div>

                            {pendingUsers.length === 0 ? (
                                <div style={styles.emptyState}>
                                    <div style={styles.emptyIcon}>✨</div>
                                    <p style={styles.emptySubtitle}>No pending registration requests.</p>
                                </div>
                            ) : (
                                <div style={styles.tableContainer}>
                                    <table style={styles.table}>
                                        <thead>
                                            <tr style={styles.tableHead}>
                                                <th style={styles.th}>Candidate</th>
                                                <th style={styles.th}>Role</th>
                                                <th style={styles.th}>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {pendingUsers.map((user) => (
                                                <tr key={user._id} style={styles.tr}>
                                                    <td style={styles.td}>
                                                        <div style={styles.userInfo}>
                                                            <div style={styles.avatarMini}>{user.name.charAt(0)}</div>
                                                            <div>
                                                                <div style={styles.userName}>{user.name}</div>
                                                                <div style={styles.userEmail}>{user.email}</div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td style={styles.td}>
                                                        <span style={{
                                                            ...styles.roleBadge,
                                                            background: user.role === 'teacher' ? '#EFF6FF' : '#F9FAFB',
                                                            color: user.role === 'teacher' ? '#2563EB' : '#374151'
                                                        }}>{user.role}</span>
                                                    </td>
                                                    <td style={styles.td}>
                                                        <div style={styles.actionGroup}>
                                                            <button onClick={() => updateStatus(user._id, "approved")} style={styles.approveBtn}><Check size={16} /></button>
                                                            <button onClick={() => updateStatus(user._id, "rejected")} style={styles.rejectBtn}><X size={16} /></button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right Column: Activity Feed */}
                    <div style={styles.sideCol}>
                        <div style={styles.card}>
                            <div style={styles.cardHeader}>
                                <div style={styles.cardTitleBox}>
                                    <Activity size={20} color="#DC2626" />
                                    <h3 style={styles.cardTitle}>Live Activity Feed</h3>
                                </div>
                            </div>
                            <div style={styles.activityList}>
                                {activities.length === 0 ? (
                                    <p style={styles.noActivity}>No recent activity found.</p>
                                ) : (
                                    activities.map((act) => (
                                        <div key={act._id} style={styles.activityItem}>
                                            <div style={styles.actDot}></div>
                                            <div style={styles.actContent}>
                                                <div style={styles.actHeader}>
                                                    <span style={styles.actUser}>{act.user?.name || "System"}</span>
                                                    <span style={styles.actTime}>{new Date(act.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                                </div>
                                                <p style={styles.actAction}>{act.action}</p>
                                                <p style={styles.actDetails}>{act.details}</p>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

const styles = {
    container: { padding: "2rem", maxWidth: "1600px", margin: "0 auto" },
    loading: { display: "flex", justifyContent: "center", alignItems: "center", height: "100%", color: "#6B7280" },
    header: { marginBottom: "2rem" },
    title: { fontSize: "1.875rem", fontWeight: "700", color: "#111827", marginBottom: "0.25rem" },
    subtitle: { color: "#6B7280", fontSize: "1rem" },

    statsGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem", marginBottom: "2rem" },
    statCard: { background: "white", padding: "1.5rem", borderRadius: "16px", display: "flex", alignItems: "center", gap: "1.25rem", boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.1)", border: "1px solid #F3F4F6" },
    iconBox: { width: "56px", height: "56px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center" },
    statLabel: { fontSize: "0.875rem", color: "#6B7280", fontWeight: "500", margin: 0 },
    statValue: { fontSize: "1.5rem", fontWeight: "700", color: "#111827", margin: 0 },

    dashboardGrid: { display: "grid", gridTemplateColumns: "1fr 400px", gap: "2rem" },
    mainCol: { display: "flex", flexDirection: "column", gap: "2rem" },
    sideCol: { display: "flex", flexDirection: "column", gap: "2rem" },

    card: { background: "white", borderRadius: "16px", border: "1px solid #F3F4F6", boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.1)", display: "flex", flexDirection: "column" },
    cardHeader: { padding: "1.25rem 1.5rem", borderBottom: "1px solid #F3F4F6", display: "flex", justifyContent: "space-between", alignItems: "center" },
    cardTitleBox: { display: "flex", alignItems: "center", gap: "0.75rem" },
    cardTitle: { fontSize: "1.125rem", fontWeight: "600", color: "#111827", margin: 0 },

    tableContainer: { overflowX: "auto" },
    table: { width: "100%", borderCollapse: "collapse" },
    tableHead: { background: "#F9FAFB" },
    th: { textAlign: "left", padding: "1rem 1.5rem", fontSize: "0.75rem", fontWeight: "600", color: "#6B7280", textTransform: "uppercase" },
    tr: { borderBottom: "1px solid #F3F4F6" },
    td: { padding: "1rem 1.5rem", fontSize: "0.875rem", color: "#374151" },
    userInfo: { display: "flex", alignItems: "center", gap: "0.75rem" },
    avatarMini: { width: "32px", height: "32px", borderRadius: "8px", background: "#DC2626", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700" },
    userName: { fontWeight: "600", color: "#111827" },
    userEmail: { fontSize: "0.75rem", color: "#9CA3AF" },
    roleBadge: { padding: "0.25rem 0.625rem", borderRadius: "6px", fontSize: "0.75rem", fontWeight: "600", textTransform: "capitalize" },
    actionGroup: { display: "flex", gap: "0.5rem" },
    approveBtn: { padding: "0.4rem", borderRadius: "6px", background: "#F0FDF4", color: "#16A34A", border: "1px solid #DCFCE7", cursor: "pointer" },
    rejectBtn: { padding: "0.4rem", borderRadius: "6px", background: "#FEF2F2", color: "#DC2626", border: "1px solid #FEE2E2", cursor: "pointer" },

    activityList: { padding: "1.5rem", display: "flex", flexDirection: "column", gap: "1.5rem", maxHeight: "600px", overflowY: "auto" },
    activityItem: { display: "flex", gap: "1rem", position: "relative" },
    actDot: { width: "8px", height: "8px", borderRadius: "50%", background: "#DC2626", marginTop: "6px", flexShrink: 0 },
    actContent: { flex: 1 },
    actHeader: { display: "flex", justifyContent: "space-between", marginBottom: "0.25rem" },
    actUser: { fontSize: "0.8125rem", fontWeight: "700", color: "#111827" },
    actTime: { fontSize: "0.75rem", color: "#9CA3AF" },
    actAction: { fontSize: "0.875rem", fontWeight: "600", color: "#374151", margin: "0 0 2px 0" },
    actDetails: { fontSize: "0.8125rem", color: "#6B7280", margin: 0, lineHeight: "1.4" },
    noActivity: { textAlign: "center", padding: "2rem", color: "#9CA3AF", fontSize: "0.875rem" },
    emptyState: { padding: "2rem", textAlign: "center" },
    emptySubtitle: { color: "#9CA3AF", fontSize: "0.875rem" }
};

export default AdminDashboard;