import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Users,
  BookOpen,
  Calendar,
  X,
  FileText,
  TrendingUp,
  UserCheck,
  MoreVertical,
  ClipboardList,
  CheckCircle2,
  Clock,
  Plus,
  Upload,
  Download
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import toast from "react-hot-toast";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';

const TeacherDashboard = () => {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal States
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showMarksModal, setShowMarksModal] = useState(false);
  const [showAttendanceModal, setShowAttendanceModal] = useState(false);

  // Form Data
  const [marksData, setMarksData] = useState({ subject: "", score: "", maxScore: "", semester: "1" });
  const [attendanceData, setAttendanceData] = useState({ date: new Date().toISOString().split('T')[0], status: "Present" });

  // Assignment States
  const [activeTab, setActiveTab] = useState("students");
  const [assignments, setAssignments] = useState([]);
  const [showAssignmentModal, setShowAssignmentModal] = useState(false);
  const [showAssignmentDetailModal, setShowAssignmentDetailModal] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [assignmentData, setAssignmentData] = useState({ title: "", deadline: "", subject: "" });
  const [selectedFile, setSelectedFile] = useState(null);
  const [assignmentSubmissions, setAssignmentSubmissions] = useState({ assignment: null, submissions: [], pendingStudents: [] });
  const [gradingData, setGradingData] = useState({ grade: "", feedback: "" });
  const [showGradingModal, setShowGradingModal] = useState(false);
  const [selectedSubmission, setSelectedSubmission] = useState(null);

  // Class Management States
  const [assignedClasses, setAssignedClasses] = useState([]);
  const [activeClass, setActiveClass] = useState("All");
  const [showConfigModal, setShowConfigModal] = useState(false);
  const AVAILABLE_CLASSES = ["1 BCA A", "1 BCA B", "2 BCA A", "2 BCA B", "3 BCA A", "3 BCA B"];

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/teacher-login");
    } else {
      fetchTeacherProfile();
      fetchStudents();
      fetchAssignments();
    }
  }, []);

  const fetchTeacherProfile = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5001/api/teacher/profile", {
        headers: { "x-auth-token": token }
      });
      if (res.data.assignedClasses) {
        setAssignedClasses(res.data.assignedClasses);
      }
    } catch (err) {
      console.error("Error fetching teacher profile", err);
    }
  };

  const updateAssignedClasses = async (newClasses) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put("http://localhost:5001/api/auth/update-profile", {
        assignedClasses: newClasses
      }, {
        headers: { "x-auth-token": token }
      });
      setAssignedClasses(newClasses);
      toast.success("Classes updated successfully!");
    } catch (err) {
      toast.error("Failed to update classes");
    }
  };

  const toggleClass = (cls) => {
    const newClasses = assignedClasses.includes(cls)
      ? assignedClasses.filter(c => c !== cls)
      : [...assignedClasses, cls];
    updateAssignedClasses(newClasses);
  };

  const fetchStudents = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5001/api/teacher/students", {
        headers: { "x-auth-token": token }
      });
      setStudents(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching students", err);
      toast.error("Failed to fetch students");
      setLoading(false);
    }
  };

  const openMarksModal = (student) => {
    setSelectedStudent(student);
    setShowMarksModal(true);
  };

  const openAttendanceModal = (student) => {
    setSelectedStudent(student);
    setShowAttendanceModal(true);
  };

  const submitMarks = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await axios.post("http://localhost:5001/api/teacher/marks", {
        studentId: selectedStudent._id,
        ...marksData
      }, {
        headers: { "x-auth-token": token }
      });
      toast.success("Marks added successfully!");
      setShowMarksModal(false);
      setMarksData({ subject: "", score: "", maxScore: "", semester: "1" });
    } catch (err) {
      toast.error("Error adding marks");
    }
  };

  const submitAttendance = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await axios.post("http://localhost:5001/api/teacher/attendance", {
        studentId: selectedStudent._id,
        ...attendanceData
      }, {
        headers: { "x-auth-token": token }
      });
      toast.success("Attendance recorded successfully!");
      setShowAttendanceModal(false);
    } catch (err) {
      toast.error("Error recording attendance");
    }
  };

  const fetchAssignments = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5001/api/assignments/teacher", {
        headers: { "x-auth-token": token }
      });
      setAssignments(res.data);
    } catch (err) {
      console.error("Error fetching assignments", err);
    }
  };

  const createAssignment = async (e) => {
    e.preventDefault();
    try {
      if (!selectedFile) {
        return toast.error("Please select a file to upload");
      }

      const token = localStorage.getItem("token");
      const formData = new FormData();
      formData.append("title", assignmentData.title);
      formData.append("subject", assignmentData.subject);
      formData.append("deadline", assignmentData.deadline);
      formData.append("file", selectedFile);

      await axios.post("http://localhost:5001/api/assignments", formData, {
        headers: {
          "x-auth-token": token,
          "Content-Type": "multipart/form-data"
        }
      });
      toast.success("Assignment created!");
      setShowAssignmentModal(false);
      setAssignmentData({ title: "", deadline: "", subject: "" });
      setSelectedFile(null);
      fetchAssignments();
    } catch (err) {
      toast.error("Error creating assignment");
    }
  };

  const openAssignmentDetails = async (assignment) => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(`http://localhost:5001/api/assignments/details/${assignment._id}`, {
        headers: { "x-auth-token": token }
      });
      setAssignmentSubmissions(res.data);
      setShowAssignmentDetailModal(true);
    } catch (err) {
      toast.error("Error fetching assignment details");
    }
  };

  const openGradingModal = (submission) => {
    setSelectedSubmission(submission);
    setGradingData({ grade: submission.grade || "", feedback: submission.feedback || "" });
    setShowGradingModal(true);
  };

  const submitGrade = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await axios.put(`http://localhost:5001/api/assignments/grade/${selectedSubmission._id}`, gradingData, {
        headers: { "x-auth-token": token }
      });
      toast.success("Submission graded!");
      setShowGradingModal(false);
      // Refresh details
      openAssignmentDetails(assignmentSubmissions.assignment);
    } catch (err) {
      toast.error("Error grading submission");
    }
  };

  // Chart Data (Student Distribution)
  const chartData = [
    { name: 'Grade A', value: 8, color: '#10B981' },
    { name: 'Grade B', value: 12, color: '#3B82F6' },
    { name: 'Grade C', value: 5, color: '#F59E0B' },
    { name: 'Grade D', value: 2, color: '#EF4444' },
  ];

  if (loading) return <Layout><div style={styles.loading}>Loading Class Management...</div></Layout>;

  return (
    <Layout>
      <div style={styles.container}>
        <div style={styles.header}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h1 style={styles.title}>Teacher Dashboard</h1>
              <p style={styles.subtitle}>Welcome back, Prof. {localStorage.getItem('name')}</p>
            </div>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <button
                onClick={() => setShowConfigModal(true)}
                style={{ ...styles.exportBtn, background: '#EFF6FF', color: '#2563EB', border: '1px solid #DBEAFE' }}
              >
                <Plus size={16} /> Manage Classes
              </button>
              <div style={styles.tabGroup}>
                <button
                  onClick={() => setActiveTab("students")}
                  style={{ ...styles.tab, ...(activeTab === "students" ? styles.activeTab : {}) }}
                >
                  <Users size={18} /> Class Management
                </button>
                <button
                  onClick={() => setActiveTab("assignments")}
                  style={{ ...styles.tab, ...(activeTab === "assignments" ? styles.activeTab : {}) }}
                >
                  <ClipboardList size={18} /> Assignments & Records
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Teacher Stats */}
        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <div style={{ ...styles.iconBox, background: '#FEF2F2' }}>
              <Users size={24} color="#DC2626" />
            </div>
            <div>
              <p style={styles.statLabel}>Total Students</p>
              <h3 style={styles.statValue}>{students.length}</h3>
            </div>
          </div>
          <div style={styles.statCard}>
            <div style={{ ...styles.iconBox, background: '#F0FDF4' }}>
              <UserCheck size={24} color="#16A34A" />
            </div>
            <div>
              <p style={styles.statLabel}>Attnd. Avg</p>
              <h3 style={styles.statValue}>92%</h3>
            </div>
          </div>
          <div style={styles.statCard}>
            <div style={{ ...styles.iconBox, background: '#EFF6FF' }}>
              <TrendingUp size={24} color="#2563EB" />
            </div>
            <div>
              <p style={styles.statLabel}>Class Pass Rate</p>
              <h3 style={styles.statValue}>88%</h3>
            </div>
          </div>
          <button
            onClick={() => navigate('/notices')}
            style={{ ...styles.statCard, cursor: 'pointer', background: '#DC2626', color: 'white', border: 'none' }}
          >
            <div style={{ ...styles.iconBox, background: 'rgba(255,255,255,0.2)' }}>
              <FileText size={24} color="white" />
            </div>
            <div style={{ textAlign: 'left' }}>
              <p style={{ ...styles.statLabel, color: 'rgba(255,255,255,0.8)' }}>Communication</p>
              <h3 style={{ ...styles.statValue, color: 'white' }}>Post Notice</h3>
            </div>
          </button>
        </div>

        {activeTab === "students" ? (
          <div style={styles.mainContent}>
            {/* Performance Chart */}
            <div style={styles.chartSection}>
              <div style={styles.card}>
                <div style={styles.cardHeader}>
                  <h3 style={styles.cardTitle}>Student Grade Distribution</h3>
                </div>
                <div style={{ height: '300px', padding: '1rem' }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9CA3AF' }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9CA3AF' }} />
                      <Tooltip
                        cursor={{ fill: 'transparent' }}
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      />
                      <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Students List */}
            <div style={styles.card}>
              <div style={styles.cardHeader}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                  <h3 style={styles.cardTitle}>Assigned Students</h3>
                  <div style={styles.classFilters}>
                    <button
                      onClick={() => setActiveClass("All")}
                      style={{ ...styles.filterTab, ...(activeClass === "All" ? styles.activeFilterTab : {}) }}
                    >
                      All Classes
                    </button>
                    {assignedClasses.map(cls => (
                      <button
                        key={cls}
                        onClick={() => setActiveClass(cls)}
                        style={{ ...styles.filterTab, ...(activeClass === cls ? styles.activeFilterTab : {}) }}
                      >
                        {cls}
                      </button>
                    ))}
                  </div>
                </div>
                <button style={styles.exportBtn}>Export CSV</button>
              </div>
              <div style={styles.tableContainer}>
                <table style={styles.table}>
                  <thead>
                    <tr style={styles.tableHead}>
                      <th style={styles.th}>Student Name</th>
                      <th style={styles.th}>Class</th>
                      <th style={styles.th}>Registration</th>
                      <th style={styles.th}>Email</th>
                      <th style={styles.th}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students
                      .filter(s => activeClass === "All" || (s.className || s.department) === activeClass)
                      .map(student => (
                        <tr key={student._id} style={styles.tr}>
                          <td style={styles.td}>
                            <div style={styles.studentInfo}>
                              <div style={styles.avatar}>{student.name.charAt(0)}</div>
                              <span style={styles.studentName}>{student.name}</span>
                            </div>
                          </td>
                          <td style={styles.td}>
                            <span style={{ fontSize: '12px', fontWeight: '700', color: '#6B7280' }}>
                              {student.className || student.department || "No Class"}
                            </span>
                          </td>
                          <td style={styles.td}>{student.registerNumber || "Pending"}</td>
                          <td style={styles.td}>{student.email}</td>
                          <td style={styles.td}>
                            <div style={styles.actionGroup}>
                              <button onClick={() => openMarksModal(student)} style={styles.actionBtn}>
                                <FileText size={16} /> <span>Marks</span>
                              </button>
                              <button onClick={() => openAttendanceModal(student)} style={styles.actionBtn}>
                                <Calendar size={16} /> <span>Attendance</span>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : (
          <div style={styles.mainContent}>
            <div style={styles.card}>
              <div style={styles.cardHeader}>
                <h3 style={styles.cardTitle}>Assignments Records</h3>
                <button
                  onClick={() => setShowAssignmentModal(true)}
                  style={{ ...styles.submitBtn, marginTop: 0, padding: '0.5rem 1rem' }}
                >
                  <Plus size={16} /> Create Assignment
                </button>
              </div>
              <div style={styles.tableContainer}>
                <table style={styles.table}>
                  <thead>
                    <tr style={styles.tableHead}>
                      <th style={styles.th}>Assignment Title</th>
                      <th style={styles.th}>Subject</th>
                      <th style={styles.th}>Deadline</th>
                      <th style={styles.th}>Created date</th>
                      <th style={styles.th}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {assignments.map(assignment => (
                      <tr key={assignment._id} style={styles.tr}>
                        <td style={styles.td}><strong>{assignment.title}</strong></td>
                        <td style={styles.td}>{assignment.subject}</td>
                        <td style={styles.td}>{new Date(assignment.deadline).toLocaleDateString()}</td>
                        <td style={styles.td}>{new Date(assignment.createdAt).toLocaleDateString()}</td>
                        <td style={styles.td}>
                          <button
                            onClick={() => openAssignmentDetails(assignment)}
                            style={styles.actionBtn}
                          >
                            View Submissions
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Manage Classes Modal */}
        {showConfigModal && (
          <div style={styles.modalOverlay}>
            <div style={{ ...styles.modal, maxWidth: '600px' }}>
              <div style={styles.modalHeader}>
                <div>
                  <h3 style={{ margin: 0 }}>Assign Classes</h3>
                  <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.875rem', color: '#6B7280' }}>Select classes you want to manage on your dashboard</p>
                </div>
                <button onClick={() => setShowConfigModal(false)} style={styles.closeBtn}><X size={20} /></button>
              </div>

              <div style={styles.classSelectionGrid}>
                {AVAILABLE_CLASSES.map(cls => (
                  <div
                    key={cls}
                    onClick={() => toggleClass(cls)}
                    style={{
                      ...styles.classItem,
                      ...(assignedClasses.includes(cls) ? styles.classChecked : {})
                    }}
                  >
                    <div style={{
                      ...styles.classCheckbox,
                      ...(assignedClasses.includes(cls) ? styles.classCheckboxChecked : {})
                    }}>
                      {assignedClasses.includes(cls) && <CheckCircle2 size={12} color="white" />}
                    </div>
                    <span style={styles.classLabel}>{cls}</span>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end' }}>
                <button
                  onClick={() => setShowConfigModal(false)}
                  style={{ ...styles.submitBtn, width: 'auto', padding: '0.75rem 2rem' }}
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Create Assignment Modal */}
        {showAssignmentModal && (
          <div style={styles.modalOverlay}>
            <div style={styles.modal}>
              <div style={styles.modalHeader}>
                <h3>Create New Assignment</h3>
                <button onClick={() => setShowAssignmentModal(false)} style={styles.closeBtn}><X size={20} /></button>
              </div>
              <form onSubmit={createAssignment} style={styles.form}>
                <div style={styles.inputGroup}>
                  <label style={styles.label}>Title</label>
                  <input
                    style={styles.input}
                    type="text"
                    required
                    value={assignmentData.title}
                    onChange={(e) => setAssignmentData({ ...assignmentData, title: e.target.value })}
                    placeholder="e.g. React Basics"
                  />
                </div>
                <div style={styles.inputGroup}>
                  <label style={styles.label}>Assignment File (PPT, PDF, etc.)</label>
                  <div style={styles.fileUploadBox}>
                    <input
                      type="file"
                      id="assignmentFile"
                      style={{ display: 'none' }}
                      onChange={(e) => setSelectedFile(e.target.files[0])}
                      accept=".pdf,.ppt,.pptx,.doc,.docx"
                    />
                    <label htmlFor="assignmentFile" style={styles.fileLabel}>
                      <Upload size={20} />
                      <span>{selectedFile ? selectedFile.name : "Click to upload file"}</span>
                    </label>
                  </div>
                </div>
                <div style={styles.row}>
                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Subject</label>
                    <input
                      style={styles.input}
                      type="text"
                      required
                      value={assignmentData.subject}
                      onChange={(e) => setAssignmentData({ ...assignmentData, subject: e.target.value })}
                    />
                  </div>
                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Deadline</label>
                    <input
                      style={styles.input}
                      type="date"
                      required
                      value={assignmentData.deadline}
                      onChange={(e) => setAssignmentData({ ...assignmentData, deadline: e.target.value })}
                    />
                  </div>
                </div>
                <button type="submit" style={styles.submitBtn}>Schedule Assignment</button>
              </form>
            </div>
          </div>
        )}

        {/* Assignment Details Modal (Submissions) */}
        {
          showAssignmentDetailModal && (
            <div style={styles.modalOverlay}>
              <div style={{ ...styles.modal, maxWidth: '900px' }}>
                <div style={styles.modalHeader}>
                  <h3>{assignmentSubmissions.assignment?.title} - Records</h3>
                  <button onClick={() => setShowAssignmentDetailModal(false)} style={styles.closeBtn}><X size={20} /></button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2rem' }}>
                  <div>
                    <h4 style={{ marginBottom: '1rem' }}>Submissions ({assignmentSubmissions.submissions.length})</h4>
                    <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                      <table style={styles.table}>
                        <thead>
                          <tr style={styles.tableHead}>
                            <th style={styles.th}>Student</th>
                            <th style={styles.th}>Status</th>
                            <th style={styles.th}>Grade</th>
                            <th style={styles.th}>Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {assignmentSubmissions.submissions.map(sub => (
                            <tr key={sub._id} style={styles.tr}>
                              <td style={styles.td}>{sub.student.name}</td>
                              <td style={styles.td}>
                                <span style={{
                                  padding: '2px 8px',
                                  borderRadius: '4px',
                                  fontSize: '12px',
                                  background: sub.status === 'graded' ? '#D1FAE5' : '#DBEAFE',
                                  color: sub.status === 'graded' ? '#065F46' : '#1E40AF'
                                }}>
                                  {sub.status}
                                </span>
                              </td>
                              <td style={styles.td}>{sub.grade || '-'}</td>
                              <td style={styles.td}>
                                <button
                                  onClick={() => openGradingModal(sub)}
                                  style={{ ...styles.actionBtn, padding: '4px 8px' }}
                                >
                                  Grade
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div>
                    <h4 style={{ marginBottom: '1rem', color: '#DC2626' }}>Not Submitted ({assignmentSubmissions.pendingStudents.length})</h4>
                    <div style={{ maxHeight: '400px', overflowY: 'auto', background: '#FEF2F2', padding: '1rem', borderRadius: '12px' }}>
                      {assignmentSubmissions.pendingStudents.length > 0 ? (
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                          {assignmentSubmissions.pendingStudents.map(student => (
                            <li key={student._id} style={{ padding: '8px 0', borderBottom: '1px solid #FEE2E2', fontSize: '14px' }}>
                              <strong>{student.name}</strong> ({student.registerNumber || 'N/A'})
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p style={{ fontSize: '14px', color: '#6B7280' }}>All students have submitted!</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        }

        {/* Grading Modal */}
        {
          showGradingModal && (
            <div style={{ ...styles.modalOverlay, zIndex: 1100 }}>
              <div style={styles.modal}>
                <div style={styles.modalHeader}>
                  <h3>Grade Submission: {selectedSubmission?.student.name}</h3>
                  <button onClick={() => setShowGradingModal(false)} style={styles.closeBtn}><X size={20} /></button>
                </div>
                <div style={{ marginBottom: '1.5rem', padding: '1.25rem', background: '#F0F9FF', borderRadius: '16px', border: '1px solid #BAE6FD', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <p style={{ fontWeight: '700', margin: '0 0 0.25rem 0', color: '#0369A1' }}>Student Submission</p>
                    <p style={{ margin: 0, fontSize: '0.875rem', color: '#075985' }}>Click the button to download the student's work.</p>
                  </div>
                  <a
                    href={`http://localhost:5001/${selectedSubmission?.fileUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ ...styles.actionBtn, background: '#0284C7', color: 'white', textDecoration: 'none' }}
                  >
                    <Download size={16} /> Download File
                  </a>
                </div>
                <form onSubmit={submitGrade} style={styles.form}>
                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Marks / Grade</label>
                    <input
                      style={styles.input}
                      type="number"
                      required
                      value={gradingData.grade}
                      onChange={(e) => setGradingData({ ...gradingData, grade: e.target.value })}
                    />
                  </div>
                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Feedback</label>
                    <textarea
                      style={{ ...styles.input, height: '80px', resize: 'none' }}
                      value={gradingData.feedback}
                      onChange={(e) => setGradingData({ ...gradingData, feedback: e.target.value })}
                    />
                  </div>
                  <button type="submit" style={styles.submitBtn}>Save Grade</button>
                </form>
              </div>
            </div>
          )
        }
      </div >

      {/* Modals remain the same but with better styling */}
      {
        showMarksModal && (
          <div style={styles.modalOverlay}>
            <div style={styles.modal}>
              <div style={styles.modalHeader}>
                <h3>Add Marks for {selectedStudent?.name}</h3>
                <button onClick={() => setShowMarksModal(false)} style={styles.closeBtn}><X size={20} /></button>
              </div>
              <form onSubmit={submitMarks} style={styles.form}>
                <div style={styles.inputGroup}>
                  <label style={styles.label}>Subject</label>
                  <input
                    style={styles.input}
                    type="text"
                    required
                    value={marksData.subject}
                    onChange={(e) => setMarksData({ ...marksData, subject: e.target.value })}
                  />
                </div>
                <div style={styles.row}>
                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Score</label>
                    <input
                      style={styles.input}
                      type="number"
                      required
                      value={marksData.score}
                      onChange={(e) => setMarksData({ ...marksData, score: e.target.value })}
                    />
                  </div>
                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Max Score</label>
                    <input
                      style={styles.input}
                      type="number"
                      required
                      value={marksData.maxScore}
                      onChange={(e) => setMarksData({ ...marksData, maxScore: e.target.value })}
                    />
                  </div>
                </div>
                <button type="submit" style={styles.submitBtn}>Save Marks</button>
              </form>
            </div>
          </div>
        )
      }

      {
        showAttendanceModal && (
          <div style={styles.modalOverlay}>
            <div style={styles.modal}>
              <div style={styles.modalHeader}>
                <h3>Add Attendance for {selectedStudent?.name}</h3>
                <button onClick={() => setShowAttendanceModal(false)} style={styles.closeBtn}><X size={20} /></button>
              </div>
              <form onSubmit={submitAttendance} style={styles.form}>
                <div style={styles.inputGroup}>
                  <label style={styles.label}>Date</label>
                  <input style={styles.input} type="date" required value={attendanceData.date} onChange={(e) => setAttendanceData({ ...attendanceData, date: e.target.value })} />
                </div>
                <div style={styles.inputGroup}>
                  <label style={styles.label}>Status</label>
                  <select style={styles.input} value={attendanceData.status} onChange={(e) => setAttendanceData({ ...attendanceData, status: e.target.value })}>
                    <option value="Present">Present</option>
                    <option value="Absent">Absent</option>
                  </select>
                </div>
                <button type="submit" style={styles.submitBtn}>Save Attendance</button>
              </form>
            </div>
          </div>
        )
      }
    </Layout >
  );
};

const styles = {
  container: { padding: "2rem", maxWidth: "1400px", margin: "0 auto" },
  loading: { display: "flex", justifyContent: "center", alignItems: "center", height: "100%", color: "#6B7280" },

  header: { marginBottom: "2rem" },
  title: { fontSize: "1.875rem", fontWeight: "700", color: "#111827", marginBottom: "0.25rem" },
  subtitle: { color: "#6B7280", fontSize: "1rem" },

  statsGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem", marginBottom: "2rem" },
  statCard: { background: "white", padding: "1.5rem", borderRadius: "16px", display: "flex", alignItems: "center", gap: "1.25rem", boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.1)", border: "1px solid #F3F4F6" },
  iconBox: { width: "56px", height: "56px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center" },
  statLabel: { fontSize: "0.875rem", color: "#6B7280", fontWeight: "500", margin: 0 },
  statValue: { fontSize: "1.5rem", fontWeight: "700", color: "#111827", margin: 0 },

  mainContent: { display: "flex", flexDirection: "column", gap: "2rem" },

  card: { background: "white", borderRadius: "16px", border: "1px solid #F3F4F6", boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.1)", overflow: "hidden" },
  cardHeader: { padding: "1.25rem 1.5rem", borderBottom: "1px solid #F3F4F6", display: "flex", justifyContent: "space-between", alignItems: "center" },
  cardTitle: { fontSize: "1.125rem", fontWeight: "600", color: "#111827", margin: 0 },
  exportBtn: { padding: "0.5rem 1rem", background: "#F3F4F6", border: "none", borderRadius: "8px", fontSize: "0.875rem", fontWeight: "600", cursor: "pointer" },

  tableContainer: { overflowX: "auto" },
  table: { width: "100%", borderCollapse: "collapse" },
  tableHead: { background: "#F9FAFB" },
  th: { textAlign: "left", padding: "1rem 1.5rem", fontSize: "0.75rem", fontWeight: "600", color: "#6B7280", textTransform: "uppercase" },
  tr: { borderBottom: "1px solid #F3F4F6", transition: "background 0.2s" },
  td: { padding: "1rem 1.5rem", fontSize: "0.875rem", color: "#374151" },

  studentInfo: { display: "flex", alignItems: "center", gap: "0.75rem" },
  avatar: { width: "32px", height: "32px", borderRadius: "50%", background: "#DC2626", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "0.875rem" },
  studentName: { fontWeight: "600", color: "#111827" },

  actionGroup: { display: "flex", gap: "0.75rem" },
  actionBtn: { display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.5rem 0.75rem", background: "#EFF6FF", color: "#2563EB", border: "none", borderRadius: "8px", fontSize: "0.8125rem", fontWeight: "600", cursor: "pointer" },

  // Modal
  modalOverlay: { position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 },
  modal: { background: "white", padding: "2rem", borderRadius: "20px", width: "100%", maxWidth: "500px", boxShadow: "0 25px 50px -12px rgb(0 0 0 / 0.25)" },
  modalHeader: { display: "flex", justifyContent: "space-between", marginBottom: "1.5rem" },
  closeBtn: { background: "none", border: "none", cursor: "pointer", color: "#9CA3AF" },
  form: { display: "flex", flexDirection: "column", gap: "1.25rem" },
  inputGroup: { display: "flex", flexDirection: "column", gap: "0.5rem" },
  label: { fontSize: "0.875rem", fontWeight: "600", color: "#374151" },
  input: { padding: "0.75rem", borderRadius: "10px", border: "1px solid #D1D5DB", fontSize: "1rem", outline: "none" },
  row: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" },
  submitBtn: { marginTop: "1rem", padding: "0.875rem", background: "#DC2626", color: "white", borderRadius: "10px", border: "none", fontWeight: "700", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" },

  tabGroup: { display: "flex", gap: "0.5rem", background: "#F3F4F6", padding: "0.5rem", borderRadius: "12px" },
  tab: { display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.625rem 1.25rem", border: "none", borderRadius: "8px", background: "transparent", color: "#6B7280", fontWeight: "600", cursor: "pointer", transition: "all 0.2s" },
  activeTab: { background: "white", color: "#DC2626", boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.1)" },

  fileUploadBox: { border: "2px dashed #D1D5DB", borderRadius: "12px", padding: "1rem", textAlign: "center", cursor: "pointer", transition: "all 0.2s" },
  fileLabel: { display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem", color: "#6B7280", fontWeight: "500", cursor: "pointer" },

  classFilters: { display: 'flex', gap: '0.5rem', background: '#F9FAFB', padding: '4px', borderRadius: '10px', border: '1px solid #F3F4F6' },
  filterTab: { padding: '6px 12px', borderRadius: '6px', border: 'none', background: 'transparent', color: '#6B7280', fontSize: '13px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s' },
  activeFilterTab: { background: 'white', color: '#DC2626', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' },

  classSelectionGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' },
  classItem: { display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem', borderRadius: '12px', border: '1px solid #F3F4F6', cursor: 'pointer', transition: 'all 0.2s' },
  classChecked: { borderColor: '#DC2626', background: '#FEF2F2' },
  classCheckbox: { width: '18px', height: '18px', borderRadius: '4px', border: '2px solid #D1D5DB', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  classCheckboxChecked: { background: '#DC2626', borderColor: '#DC2626' },
  classLabel: { fontSize: '14px', fontWeight: '600', color: '#374151' }
};

export default TeacherDashboard;
