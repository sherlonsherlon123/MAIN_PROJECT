import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Layout from '../components/Layout';
import {
    Plus,
    FileText,
    Download,
    Trash2,
    BookOpen,
    ExternalLink,
    Search
} from 'lucide-react';
import toast from 'react-hot-toast';

const Resources = () => {
    const [resources, setResources] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [loading, setLoading] = useState(true);
    const [newResource, setNewResource] = useState({
        title: '',
        description: '',
        subject: '',
        category: 'Notes'
    });
    const [selectedFile, setSelectedFile] = useState(null);

    const role = localStorage.getItem('role');
    const userId = localStorage.getItem('userId');

    useEffect(() => {
        fetchResources();
    }, []);

    const fetchResources = async () => {
        try {
            const res = await axios.get('http://localhost:5001/api/resources/all');
            setResources(res.data);
            setLoading(false);
        } catch (err) {
            toast.error('Failed to load resources');
            setLoading(false);
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            const formData = new FormData();
            formData.append('title', newResource.title);
            formData.append('description', newResource.description);
            formData.append('subject', newResource.subject);
            formData.append('category', newResource.category);
            formData.append('teacherId', userId);
            if (selectedFile) {
                formData.append('resourceFile', selectedFile);
            } else {
                return toast.error("Please select a file to upload");
            }

            const token = localStorage.getItem('token');
            await axios.post('http://localhost:5001/api/resources/add', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    'x-auth-token': token
                }
            });

            toast.success('Resource added!');
            setShowModal(false);
            setNewResource({ title: '', description: '', subject: '', category: 'Notes' });
            setSelectedFile(null);
            fetchResources();
        } catch (err) {
            toast.error('Failed to add resource');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this resource?")) return;
        try {
            const token = localStorage.getItem('token');
            await axios.delete(`http://localhost:5001/api/resources/${id}`, {
                headers: { 'x-auth-token': token }
            });
            toast.success('Deleted');
            fetchResources();
        } catch (err) {
            toast.error('Failed to delete');
        }
    };

    return (
        <Layout>
            <div style={styles.container}>
                <div style={styles.header}>
                    <div>
                        <h1 style={styles.title}>Study Materials</h1>
                        <p style={styles.subtitle}>Access course notes, assignments, and presentations</p>
                    </div>
                    {role === 'teacher' && (
                        <button onClick={() => setShowModal(true)} style={styles.addBtn}>
                            <Plus size={18} /> Add Resource
                        </button>
                    )}
                </div>

                {loading ? (
                    <div style={styles.loading}>Loading materials...</div>
                ) : (
                    <div style={styles.resourceGrid}>
                        {resources.length === 0 ? (
                            <div style={styles.empty}>No resources uploaded yet.</div>
                        ) : (
                            resources.map(res => (
                                <div key={res._id} style={styles.resourceCard}>
                                    <div style={styles.cardTop}>
                                        <div style={{ ...styles.categoryBadge, background: res.category === 'Assignment' ? '#FEF2F2' : '#EFF6FF', color: res.category === 'Assignment' ? '#DC2626' : '#2563EB' }}>
                                            {res.category}
                                        </div>
                                        {role === 'teacher' && (
                                            <button onClick={() => handleDelete(res._id)} style={styles.deleteBtn}>
                                                <Trash2 size={16} />
                                            </button>
                                        )}
                                    </div>
                                    <div style={styles.cardContent}>
                                        <div style={styles.iconCircle}>
                                            <FileText size={24} color="#6B7280" />
                                        </div>
                                        <h3 style={styles.resourceTitle}>{res.title}</h3>
                                        <p style={styles.resourceSub}>{res.subject} • By {res.teacher?.name}</p>
                                        <p style={styles.description}>{res.description}</p>
                                    </div>
                                    <div style={styles.cardFooter}>
                                        <a href={res.url} target="_blank" rel="noopener noreferrer" style={styles.downloadLink}>
                                            <Download size={16} />
                                            <span>Download PPT / File</span>
                                        </a>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                )}

                {/* Modal for adding resource */}
                {showModal && (
                    <div style={styles.modalOverlay}>
                        <div style={styles.modal}>
                            <h2 style={{ marginBottom: '1.5rem' }}>Add New Resource</h2>
                            <form onSubmit={handleCreate} style={styles.form}>
                                <div style={styles.inputGroup}>
                                    <label>Title</label>
                                    <input type="text" required value={newResource.title} onChange={e => setNewResource({ ...newResource, title: e.target.value })} style={styles.input} placeholder="e.g. Week 1 Calculus Notes" />
                                </div>
                                <div style={styles.inputGroup}>
                                    <label>Subject</label>
                                    <input type="text" required value={newResource.subject} onChange={e => setNewResource({ ...newResource, subject: e.target.value })} style={styles.input} placeholder="e.g. Mathematics" />
                                </div>
                                <div style={styles.inputGroup}>
                                    <label>Upload PPT / File</label>
                                    <input
                                        type="file"
                                        required
                                        accept=".ppt,.pptx,.pdf,.doc,.docx"
                                        onChange={e => setSelectedFile(e.target.files[0])}
                                        style={styles.input}
                                    />
                                </div>
                                <div style={styles.inputGroup}>
                                    <label>Category</label>
                                    <select value={newResource.category} onChange={e => setNewResource({ ...newResource, category: e.target.value })} style={styles.input}>
                                        <option value="Notes">Notes</option>
                                        <option value="Assignment">Assignment</option>
                                        <option value="Presentation">Presentation</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                                <div style={styles.inputGroup}>
                                    <label>Description (Optional)</label>
                                    <textarea value={newResource.description} onChange={e => setNewResource({ ...newResource, description: e.target.value })} style={{ ...styles.input, height: '80px' }} />
                                </div>
                                <div style={styles.modalActions}>
                                    <button type="button" onClick={() => setShowModal(false)} style={styles.cancelBtn}>Cancel</button>
                                    <button type="submit" style={styles.submitBtn}>Upload Resource</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </Layout>
    );
};

const styles = {
    container: { padding: '2rem', maxWidth: '1400px', margin: '0 auto' },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' },
    title: { fontSize: '1.875rem', fontWeight: '700', color: '#111827', margin: 0 },
    subtitle: { color: '#6B7280', fontSize: '1rem', marginTop: '0.25rem' },
    addBtn: { display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem', background: '#DC2626', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '600', cursor: 'pointer' },

    resourceGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' },
    resourceCard: { background: 'white', borderRadius: '16px', border: '1px solid #F3F4F6', boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1)', overflow: 'hidden', display: 'flex', flexDirection: 'column' },
    cardTop: { padding: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    categoryBadge: { padding: '0.25rem 0.75rem', borderRadius: '99px', fontSize: '0.75rem', fontWeight: '600' },
    deleteBtn: { background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer' },
    cardContent: { padding: '0 1.5rem 1.5rem 1.5rem', flex: 1, textAlign: 'center' },
    iconCircle: { width: '60px', height: '60px', background: '#F9FAFB', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' },
    resourceTitle: { fontSize: '1.125rem', fontWeight: '700', color: '#111827', marginBottom: '0.25rem' },
    resourceSub: { fontSize: '0.8125rem', color: '#6B7280', marginBottom: '1rem' },
    description: { fontSize: '0.875rem', color: '#4B5563', lineHeight: '1.5', margin: 0 },
    cardFooter: { padding: '1.25rem', borderTop: '1px solid #F3F4F6', background: '#F9FAFB' },
    downloadLink: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', textDecoration: 'none', color: '#111827', fontWeight: '600', fontSize: '0.875rem' },

    empty: { textAlign: 'center', padding: '4rem', color: '#6B7280', gridColumn: '1 / -1' },
    loading: { textAlign: 'center', padding: '4rem', color: '#6B7280' },

    modalOverlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 },
    modal: { background: 'white', padding: '2rem', borderRadius: '20px', width: '100%', maxWidth: '500px' },
    form: { display: 'flex', flexDirection: 'column', gap: '1.25rem' },
    inputGroup: { display: 'flex', flexDirection: 'column', gap: '0.5rem' },
    input: { padding: '0.75rem', borderRadius: '10px', border: '1px solid #D1D5DB', fontSize: '1rem', outline: 'none' },
    modalActions: { display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '0.5rem' },
    cancelBtn: { padding: '0.75rem 1.5rem', background: 'none', border: 'none', color: '#6B7280', fontWeight: '600', cursor: 'pointer' },
    submitBtn: { padding: '0.75rem 1.5rem', background: '#DC2626', color: 'white', borderRadius: '10px', border: 'none', fontWeight: '600', cursor: 'pointer' }
};

export default Resources;
