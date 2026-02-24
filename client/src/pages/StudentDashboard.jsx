import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Book,
  Calendar,
  Award,
  TrendingUp,
  Clock,
  CheckCircle,
  FileText,
  Bell,
  MapPin,
  User,
  ChevronRight,
  ClipboardList,
  Send,
  X,
  Download,
  Upload
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [marks, setMarks] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [notices, setNotices] = useState([]);
  const [schedule, setSchedule] = useState([]);
  const [loading, setLoading] = useState(true);

  // Assignment States
  const [assignments, setAssignments] = useState([]);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/student-login");
    } else {
      fetchData();
    }
  }, []);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem("token");
      const headers = { "x-auth-token": token };

      const [profileRes, marksRes, attendanceRes, noticeRes, scheduleRes, assignmentRes] = await Promise.all([
        axios.get("http://localhost:5001/api/student/profile", { headers }),
        axios.get("http://localhost:5001/api/student/marks", { headers }),
        axios.get("http://localhost:5001/api/student/attendance", { headers }),
        axios.get("http://localhost:5001/api/notices/all?role=student", { headers }),
        axios.get("http://localhost:5001/api/schedule/all", { headers }).catch(() => ({ data: [] })),
        axios.get("http://localhost:5001/api/assignments/student", { headers })
      ]);

      setProfile(profileRes.data);
      setMarks(marksRes.data);
      setAttendance(attendanceRes.data);
      setNotices((noticeRes.data || []).slice(0, 3));
      setAssignments(assignmentRes.data || []);

      if (scheduleRes.data.length > 0) {
        setSchedule(scheduleRes.data);
      } else {
        // Fallback demo data
        setSchedule([
          { _id: '1', subject: 'Data Structures & Algorithms', instructor: 'Prof. Alan Turing', time: '09:00 AM', location: 'Room 101' },
          { _id: '2', subject: 'Computer Networks', instructor: 'Dr. Sarah Jenkins', time: '10:30 AM', location: 'Room 205' },
          { _id: '3', subject: 'Digital Electronics', instructor: 'Prof. Michael Faraday', time: '12:00 PM', location: 'Lab 3' },
          { _id: '4', subject: 'Operating Systems', instructor: 'Dr. Emily Watson', time: '02:00 PM', location: 'Room 302' },
          { _id: '5', subject: 'Machine Learning', instructor: 'Prof. James Brown', time: '03:30 PM', location: 'Seminar Hall' }
        ]);
      }
      setLoading(false);
    } catch (err) {
      console.error("Error fetching data", err);
      toast.error("Failed to load dashboard data");
      setLoading(false);
    }
  };

  const submitAssignment = async (e) => {
    e.preventDefault();
    try {
      if (!selectedFile) {
        return toast.error("Please select a file to upload");
      }

      const token = localStorage.getItem("token");
      const formData = new FormData();
      formData.append("file", selectedFile);

      await axios.post(`http://localhost:5001/api/assignments/submit/${selectedAssignment._id}`, formData, {
        headers: {
          "x-auth-token": token,
          "Content-Type": "multipart/form-data"
        }
      });
      toast.success("Assignment submitted successfully!");
      setShowSubmitModal(false);
      setSelectedFile(null);
      fetchData(); // Refresh assignments
    } catch (err) {
      toast.error(err.response?.data?.message || "Error submitting assignment");
    }
  };

  // Calculate Stats
  const calculateStats = () => {
    const attendanceRate = attendance.length > 0
      ? ((attendance.filter(a => a.status === 'Present').length / attendance.length) * 100).toFixed(1)
      : 0;

    const avgMarks = marks.length > 0
      ? (marks.reduce((acc, curr) => acc + (curr.score / curr.maxScore), 0) / marks.length * 100).toFixed(1)
      : 0;

    return { attendanceRate, avgMarks };
  };

  const stats = calculateStats();

  // Chart Data
  const chartData = marks.map((m, idx) => ({
    name: m.subject.substring(0, 5),
    score: (m.score / m.maxScore) * 100
  })).slice(-6);

  if (loading) return <Layout><div style={styles.loading}>Loading Dashboard...</div></Layout>;

  return (
    <Layout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={styles.container}
      >
        {/* Header Section */}
        <div style={styles.welcomeHeader}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            {profile?.name?.toLowerCase().includes('sherl') ? (
              <img
                src="/profile_sherlon.jpg"
                alt="Profile"
                style={{ width: '60px', height: '60px', borderRadius: '18px', objectFit: 'cover', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
            ) : profile?.name?.toLowerCase().includes('alan') ? (
              <img
                src="/profile_alan.jpg"
                alt="Profile"
                style={{ width: '60px', height: '60px', borderRadius: '18px', objectFit: 'cover', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
            ) : profile?.name?.toLowerCase().includes('bazil') ? (
              <img
                src="/profile_bazil.jpg"
                alt="Profile"
                style={{ width: '60px', height: '60px', borderRadius: '18px', objectFit: 'cover', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
            ) : profile?.name?.toLowerCase().includes('jacob') ? (
              <img
                src="/profile_jacob.jpg"
                alt="Profile"
                style={{ width: '60px', height: '60px', borderRadius: '18px', objectFit: 'cover', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
            ) : profile?.name?.toLowerCase().includes('amal') ? (
              <img
                src="/profile_amal.jpg"
                alt="Profile"
                style={{ width: '60px', height: '60px', borderRadius: '18px', objectFit: 'cover', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
            ) : profile?.name?.toLowerCase().includes('rose') ? (
              <img
                src="/profile_rose.jpg"
                alt="Profile"
                style={{ width: '60px', height: '60px', borderRadius: '18px', objectFit: 'cover', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
            ) : (
              <div style={{ width: '60px', height: '60px', borderRadius: '18px', background: '#DC2626', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: '800' }}>
                {profile?.name?.charAt(0)}
              </div>
            )}
            <div>
              <h1 style={styles.greeting}>Welcome back, {profile?.name}! 👋</h1>
              <p style={styles.subGreeting}>Here's what's happening with your studies today.</p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div style={styles.statsGrid}>
          {[
            { label: 'Avg performance', value: `${stats.avgMarks}%`, icon: Award, color: '#2563EB', bg: '#EFF6FF' },
            { label: 'Attendance Rate', value: `${stats.attendanceRate}%`, icon: CheckCircle, color: '#10B981', bg: '#ECFDF5' },
            { label: 'Active Courses', value: profile?.courses?.length || 5, icon: Book, color: '#F97316', bg: '#FFF7ED' }
          ].map((stat, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              style={styles.statCard}
            >
              <div style={{ ...styles.iconBox, background: stat.bg }}>
                <stat.icon size={24} color={stat.color} />
              </div>
              <div>
                <p style={styles.statLabel}>{stat.label}</p>
                <h3 style={styles.statValue}>{stat.value}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        <div style={styles.mainGrid}>
          {/* Left Column */}
          <div style={styles.leftCol}>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              style={styles.card}
            >
              <div style={styles.cardHeader}>
                <h3 style={styles.cardTitle}>Performance Overview</h3>
                <TrendingUp size={18} color="#6B7280" />
              </div>
              <div style={{ height: '300px', width: '100%', padding: '1rem' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#DC2626" stopOpacity={0.1} />
                        <stop offset="95%" stopColor="#DC2626" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9CA3AF' }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9CA3AF' }} />
                    <Tooltip
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                      itemStyle={{ color: '#DC2626', fontWeight: 600 }}
                    />
                    <Area type="monotone" dataKey="score" stroke="#DC2626" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              style={styles.card}
            >
              <div style={styles.cardHeader}>
                <h3 style={styles.cardTitle}>Recent Marks</h3>
                <button style={styles.viewAllBtn} onClick={() => navigate('/profile')}>View All</button>
              </div>
              <div style={styles.tableContainer}>
                <table style={styles.table}>
                  <thead>
                    <tr style={styles.tableHeaderRow}>
                      <th style={styles.tableHeader}>Subject</th>
                      <th style={styles.tableHeader}>Score</th>
                      <th style={styles.tableHeader}>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {marks.slice(0, 4).map((m, i) => (
                      <tr key={m._id || i} style={styles.tableRow}>
                        <td style={styles.tableCell}>{m.subject}</td>
                        <td style={styles.tableCell}>
                          <span style={styles.scoreText}>{m.score}/{m.maxScore}</span>
                        </td>
                        <td style={styles.tableCell}>
                          <span style={{
                            ...styles.statusTag,
                            background: (m.score / m.maxScore) > 0.4 ? '#ECFDF5' : '#FEF2F2',
                            color: (m.score / m.maxScore) > 0.4 ? '#10B981' : '#EF4444'
                          }}>
                            {(m.score / m.maxScore) > 0.4 ? 'Passed' : 'Failed'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>

          {/* Right Column */}
          <div style={styles.rightCol}>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              style={styles.card}
            >
              <div style={styles.cardHeader}>
                <h3 style={styles.cardTitle}>Latest Announcements</h3>
                <Bell size={18} color="#6B7280" />
              </div>
              <div style={styles.noticeList}>
                {notices.length > 0 ? notices.map((notice, i) => (
                  <div key={notice._id || i} style={styles.noticeItem}>
                    <div style={styles.noticeTag}>
                      {notice.priority === 'high' ? '🚨' : '📢'}
                    </div>
                    <div style={{ flex: 1 }}>
                      <h4 style={styles.noticeTitle}>{notice.title}</h4>
                      <p style={styles.noticeDate}>{new Date(notice.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                )) : (
                  <p style={{ textAlign: 'center', color: '#9CA3AF', fontSize: '0.875rem' }}>No new notices</p>
                )}
                <button style={styles.fullWidthBtn} onClick={() => navigate('/notices')}>See all announcements</button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              style={styles.card}
            >
              <div style={{ ...styles.cardHeader, borderBottom: 'none' }}>
                <h3 style={styles.cardTitle}>Daily Schedule</h3>
                <div style={styles.dateBadge}>{new Date().toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' })}</div>
              </div>
              <div style={styles.scheduleList}>
                {schedule.map((item, index) => (
                  <motion.div
                    key={item._id || index}
                    whileHover={{ x: 5 }}
                    style={styles.scheduleItem}
                  >
                    <div style={styles.timeLine}>
                      <span style={styles.timeText}>{item.time}</span>
                      <div style={styles.timeLineDot}></div>
                    </div>
                    <div style={styles.classCard}>
                      <div style={styles.classInfoMain}>
                        <h4 style={styles.className}>{item.subject}</h4>
                        <div style={styles.classMeta}>
                          <span style={styles.metaItem}><User size={12} /> {item.instructor}</span>
                          <span style={styles.metaItem}><MapPin size={12} /> {item.location}</span>
                        </div>
                      </div>
                      <ChevronRight size={16} color="#D1D5DB" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Assignments Section */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              style={styles.card}
            >
              <div style={styles.cardHeader}>
                <h3 style={styles.cardTitle}>Assignments & Deadlines</h3>
                <ClipboardList size={18} color="#6B7280" />
              </div>
              <div style={{ padding: '1.5rem 2rem' }}>
                {assignments.length > 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {assignments.map((assignment) => (
                      <div key={assignment._id} style={styles.assignmentItem}>
                        <div style={{ flex: 1 }}>
                          <h4 style={{ margin: 0, fontSize: '1rem', color: '#111827' }}>{assignment.title}</h4>
                          <p style={{ margin: '0.25rem 0', fontSize: '0.8125rem', color: '#6B7280' }}>
                            Subject: {assignment.subject} | Teacher: {assignment.teacher?.name}
                          </p>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
                            <span style={{
                              fontSize: '0.75rem',
                              padding: '2px 8px',
                              borderRadius: '4px',
                              background: assignment.submissionStatus === 'Pending' ? '#FEF2F2' : '#F0FDF4',
                              color: assignment.submissionStatus === 'Pending' ? '#DC2626' : '#16A34A',
                              fontWeight: '700'
                            }}>
                              {assignment.submissionStatus}
                            </span>
                            <span style={{ fontSize: '0.75rem', color: '#9CA3AF' }}>
                              Due: {new Date(assignment.deadline).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                        {assignment.submissionStatus === 'Pending' ? (
                          <button
                            onClick={() => {
                              setSelectedAssignment(assignment);
                              setShowSubmitModal(true);
                            }}
                            style={styles.actionBtnSmall}
                          >
                            <Send size={14} /> Submit
                          </button>
                        ) : (
                          <div style={{ textAlign: 'right' }}>
                            <p style={{ margin: 0, fontSize: '0.875rem', fontWeight: '800', color: '#111827' }}>
                              {assignment.grade !== null ? `Grade: ${assignment.grade}` : 'Grading...'}
                            </p>
                            {assignment.feedback && (
                              <p style={{ margin: 0, fontSize: '0.75rem', color: '#6B7280', fontStyle: 'italic' }}>
                                "{assignment.feedback}"
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p style={{ textAlign: 'center', color: '#9CA3AF' }}>No assignments assigned.</p>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Submission Modal */}
      {showSubmitModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <div style={styles.modalHeader}>
              <h3>Submit Assignment: {selectedAssignment?.title}</h3>
              <button onClick={() => setShowSubmitModal(false)} style={styles.closeBtn}><X size={20} /></button>
            </div>
            <div style={{ marginBottom: '1.5rem', padding: '1.25rem', background: '#F0F9FF', borderRadius: '16px', border: '1px solid #BAE6FD', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <p style={{ fontWeight: '700', margin: '0 0 0.25rem 0', color: '#0369A1' }}>Assignment Guidelines</p>
                <p style={{ margin: 0, fontSize: '0.875rem', color: '#075985' }}>Download the attached file to view instructions.</p>
              </div>
              <a
                href={`http://localhost:5001/${selectedAssignment?.fileUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ ...styles.actionBtnSmall, background: '#0284C7', textDecoration: 'none' }}
              >
                <Download size={16} /> Download
              </a>
            </div>
            <form onSubmit={submitAssignment} style={styles.form}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Upload Your Submission (PPT, PDF, etc.)</label>
                <div style={styles.fileUploadBox}>
                  <input
                    type="file"
                    id="studentSubmission"
                    style={{ display: 'none' }}
                    onChange={(e) => setSelectedFile(e.target.files[0])}
                    accept=".pdf,.ppt,.pptx,.doc,.docx"
                  />
                  <label htmlFor="studentSubmission" style={styles.fileLabel}>
                    <Upload size={24} />
                    <span>{selectedFile ? selectedFile.name : "Click to select your work"}</span>
                  </label>
                </div>
              </div>
              <button type="submit" style={styles.submitBtn}>
                <Send size={18} /> Submit Assignment
              </button>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
};

const styles = {
  container: { padding: "2rem", maxWidth: "1400px", margin: "0 auto", minHeight: "100vh" },
  loading: { display: "flex", justifyContent: "center", alignItems: "center", height: "80vh", color: "#6B7280", fontWeight: 500, fontSize: '1.2rem' },

  welcomeHeader: { marginBottom: "2.5rem" },
  greeting: { fontSize: "2.25rem", fontWeight: "800", color: "#111827", marginBottom: "0.5rem", letterSpacing: '-0.025em' },
  subGreeting: { color: "#6B7280", fontSize: "1.1rem" },

  statsGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem", marginBottom: "2.5rem" },
  statCard: {
    background: "white",
    padding: "1.75rem",
    borderRadius: "24px",
    display: "flex",
    alignItems: "center",
    gap: "1.5rem",
    boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.05), 0 2px 4px -2px rgb(0 0 0 / 0.05)",
    border: "1px solid #F3F4F6",
    transition: 'all 0.3s ease'
  },
  iconBox: { width: "64px", height: "64px", borderRadius: "18px", display: "flex", alignItems: "center", justifyContent: "center" },
  statLabel: { fontSize: "0.9375rem", color: "#6B7280", fontWeight: "600", margin: 0, marginBottom: '0.25rem' },
  statValue: { fontSize: "1.75rem", fontWeight: "800", color: "#111827", margin: 0 },

  mainGrid: { display: "grid", gridTemplateColumns: "1.8fr 1.2fr", gap: "2.5rem" },
  leftCol: { display: "flex", flexDirection: "column", gap: "2.5rem" },
  rightCol: { display: "flex", flexDirection: "column", gap: "2.5rem" },

  card: {
    background: "white",
    borderRadius: "24px",
    border: "1px solid #F3F4F6",
    boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.04)",
    overflow: "hidden"
  },
  cardHeader: {
    padding: "1.5rem 2rem",
    borderBottom: "1px solid #F3F4F6",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  cardTitle: { fontSize: "1.25rem", fontWeight: "700", color: "#111827", margin: 0 },
  viewAllBtn: {
    fontSize: "0.875rem",
    color: "#DC2626",
    fontWeight: "700",
    cursor: "pointer",
    background: "#FEF2F2",
    border: "none",
    padding: '0.5rem 1rem',
    borderRadius: '10px',
    transition: 'all 0.2s'
  },

  tableContainer: { padding: "0" },
  table: { width: "100%", borderCollapse: "collapse" },
  tableHeaderRow: { background: "#F9FAFB" },
  tableHeader: { textAlign: "left", padding: "1.25rem 2rem", fontSize: "0.75rem", fontWeight: "700", color: "#6B7280", textTransform: "uppercase", letterSpacing: '0.05em' },
  tableRow: { borderBottom: "1px solid #F3F4F6", transition: "background 0.2s" },
  tableCell: { padding: "1.25rem 2rem", fontSize: "0.9375rem", color: "#374151" },
  scoreText: { fontWeight: "700", color: "#111827" },
  statusTag: { padding: "0.375rem 0.875rem", borderRadius: "12px", fontSize: "0.75rem", fontWeight: "700" },

  noticeList: { padding: "1.5rem 2rem", display: "flex", flexDirection: "column", gap: "1.25rem" },
  noticeItem: { display: "flex", gap: "1.25rem", alignItems: "center", padding: "1rem", borderRadius: "16px", background: "#F9FAFB", border: '1px solid #F3F4F6' },
  noticeTag: { fontSize: "1.5rem" },
  noticeTitle: { fontSize: "1rem", fontWeight: "700", color: "#111827", margin: "0 0 0.25rem 0" },
  noticeDate: { fontSize: "0.8125rem", color: "#9CA3AF", margin: 0 },
  fullWidthBtn: {
    marginTop: "0.5rem",
    width: "100%",
    padding: "1rem",
    background: "#F3F4F6",
    borderRadius: "14px",
    fontSize: "0.9375rem",
    fontWeight: "700",
    color: "#374151",
    cursor: "pointer",
    border: 'none',
    transition: 'background 0.2s'
  },

  scheduleList: { padding: "0 2rem 2rem 2rem", display: "flex", flexDirection: "column", gap: "1.25rem" },
  scheduleItem: { display: "flex", gap: "1.5rem", position: 'relative' },
  timeLine: { display: 'flex', flexDirection: 'column', alignItems: 'center', width: '70px' },
  timeText: { fontSize: "0.8125rem", fontWeight: "800", color: "#DC2626", whiteSpace: "nowrap", marginBottom: '0.5rem' },
  timeLineDot: { width: '8px', height: '8px', borderRadius: '50%', background: '#DC2626', border: '2px solid #FEF2F2', zIndex: 2 },
  classCard: {
    flex: 1,
    background: '#F9FAFB',
    padding: '1.25rem',
    borderRadius: '20px',
    border: '1px solid #F3F4F6',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    transition: 'all 0.3s'
  },
  classInfoMain: { display: 'flex', flexDirection: 'column', gap: '0.5rem' },
  className: { fontSize: "1.0625rem", fontWeight: "700", color: "#111827", margin: 0 },
  classMeta: { display: 'flex', gap: '1rem', alignItems: 'center' },
  metaItem: { display: 'flex', alignItems: 'center', gap: '0.375rem', fontSize: '0.8125rem', color: '#6B7280', fontWeight: '500' },
  dateBadge: { background: '#F3F4F6', padding: '0.5rem 1rem', borderRadius: '12px', fontSize: '0.8125rem', fontWeight: '700', color: '#4B5563' },

  assignmentItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    padding: '1rem',
    background: '#F9FAFB',
    borderRadius: '16px',
    border: '1px solid #F3F4F6'
  },
  actionBtnSmall: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    padding: "0.5rem 1rem",
    background: "#DC2626",
    color: "white",
    border: "none",
    borderRadius: "10px",
    fontSize: "0.8125rem",
    fontWeight: "700",
    cursor: "pointer",
    transition: 'all 0.2s'
  },
  modalOverlay: { position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 },
  modal: { background: "white", padding: "2rem", borderRadius: "24px", width: "100%", maxWidth: "550px", boxShadow: "0 25px 50px -12px rgb(0 0 0 / 0.25)" },
  modalHeader: { display: "flex", justifyContent: "space-between", marginBottom: "1.5rem", alignItems: 'center' },
  closeBtn: { background: "none", border: "none", cursor: "pointer", color: "#9CA3AF" },
  form: { display: "flex", flexDirection: "column", gap: "1.25rem" },
  inputGroup: { display: "flex", flexDirection: "column", gap: "0.5rem" },
  label: { fontSize: "0.875rem", fontWeight: "700", color: "#374151" },
  input: { padding: "0.875rem", borderRadius: "12px", border: "1px solid #E5E7EB", fontSize: "1rem", outline: "none", transition: 'border-color 0.2s' },
  submitBtn: { marginTop: "0.5rem", padding: "1rem", background: "#DC2626", color: "white", borderRadius: "14px", border: "none", fontWeight: "700", cursor: "pointer", display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' },

  fileUploadBox: { border: "2px dashed #D1D5DB", borderRadius: "16px", padding: "1.5rem", textAlign: "center", cursor: "pointer", transition: "all 0.2s", background: '#F9FAFB' },
  fileLabel: { display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem", color: "#6B7280", fontWeight: "600", cursor: "pointer" }
};

export default StudentDashboard;
