import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Layout from '../components/Layout';
import { Plus, Trash2, Calendar, User, Download } from 'lucide-react';
import toast from 'react-hot-toast';

const Notices = () => {
    const [notices, setNotices] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [newNotice, setNewNotice] = useState({ title: '', targetAudience: 'all' });
    const [selectedFile, setSelectedFile] = useState(null);
    const role = localStorage.getItem('role');

    useEffect(() => {
        fetchNotices();
    }, []);

    const fetchNotices = async () => {
        try {
            const res = await axios.get(`http://localhost:5001/api/notices/all?role=${role}`);
            setNotices(res.data);
        } catch (err) {
            console.error(err);
            toast.error('Failed to load notices');
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            const formData = new FormData();
            formData.append('title', newNotice.title);
            formData.append('targetAudience', newNotice.targetAudience);
            formData.append('postedBy', localStorage.getItem('userId'));
            if (selectedFile) {
                formData.append('noticeFile', selectedFile);
            } else {
                return toast.error("Please upload a file");
            }

            const token = localStorage.getItem('token');
            await axios.post('http://localhost:5001/api/notices/create', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    'x-auth-token': token
                }
            });

            toast.success('Notice posted!');
            setShowModal(false);
            setNewNotice({ title: '', targetAudience: 'all' });
            setSelectedFile(null);
            fetchNotices();
        } catch (err) {
            toast.error('Failed to create notice');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure?")) return;
        try {
            const token = localStorage.getItem('token');
            await axios.delete(`http://localhost:5001/api/notices/delete/${id}`, {
                headers: { 'x-auth-token': token }
            });
            toast.success('Notice deleted');
            fetchNotices();
        } catch (err) {
            toast.error('Failed to delete');
        }
    };

    return (
        <Layout>
            <div className="page-container">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <div>
                        <h1 className="page-title">Notices & Announcements</h1>
                        <p className="page-subtitle">Stay updated with the latest news</p>
                    </div>
                    {(role === 'admin' || role === 'teacher') && (
                        <button
                            onClick={() => setShowModal(true)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                padding: '0.75rem 1.5rem',
                                background: 'var(--primary)',
                                color: 'white',
                                borderRadius: '8px',
                                fontWeight: '600',
                                fontSize: '0.9rem'
                            }}
                        >
                            <Plus size={18} /> Post Notice
                        </button>
                    )}
                </div>

                <div style={{ display: 'grid', gap: '1.5rem' }}>
                    {notices.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-secondary)' }}>
                            <p>No notices at the moment.</p>
                        </div>
                    ) : (
                        notices.map((notice) => (
                            <div key={notice._id} style={{
                                background: 'white',
                                padding: '1.5rem',
                                borderRadius: '12px',
                                boxShadow: 'var(--shadow-sm)',
                                border: '1px solid var(--border)',
                                position: 'relative'
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                    <div>
                                        <span style={{
                                            fontSize: '0.75rem',
                                            fontWeight: '600',
                                            color: notice.targetAudience === 'all' ? '#2563EB' : '#DC2626',
                                            background: notice.targetAudience === 'all' ? '#EFF6FF' : '#FEF2F2',
                                            padding: '0.25rem 0.75rem',
                                            borderRadius: '99px',
                                            textTransform: 'uppercase'
                                        }}>
                                            {notice.targetAudience}
                                        </span>
                                        <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginTop: '0.75rem', color: 'var(--text-main)' }}>
                                            {notice.title}
                                        </h3>
                                    </div>
                                    {(role === 'admin' || notice.postedBy?._id === localStorage.getItem('userId')) && (
                                        <button onClick={() => handleDelete(notice._id)} style={{ color: '#EF4444', padding: '0.5rem' }}>
                                            <Trash2 size={18} />
                                        </button>
                                    )}
                                </div>

                                {notice.content && (
                                    <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                                        {notice.content}
                                    </p>
                                )}

                                {notice.fileUrl && (
                                    <div style={{ marginBottom: '1.5rem' }}>
                                        <a
                                            href={notice.fileUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            style={{
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: '0.5rem',
                                                padding: '0.625rem 1.25rem',
                                                background: '#f3f4f6',
                                                color: '#374151',
                                                borderRadius: '8px',
                                                textDecoration: 'none',
                                                fontWeight: '600',
                                                fontSize: '0.875rem'
                                            }}
                                        >
                                            <Download size={16} /> Download Attachment
                                        </a>
                                    </div>
                                )}

                                <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '1.5rem',
                                    fontSize: '0.85rem',
                                    color: 'var(--text-secondary)',
                                    borderTop: '1px solid var(--border)',
                                    paddingTop: '1rem'
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <Calendar size={16} />
                                        <span>{new Date(notice.createdAt).toLocaleDateString()}</span>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <User size={16} />
                                        <span>Posted by {notice.postedBy?.name || 'Admin'}</span>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Post Notice Modal */}
                {showModal && (
                    <div style={{
                        position: 'fixed',
                        top: 0, left: 0, right: 0, bottom: 0,
                        background: 'rgba(0,0,0,0.5)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 100
                    }}>
                        <div style={{
                            background: 'white',
                            padding: '2rem',
                            borderRadius: '16px',
                            width: '100%',
                            maxWidth: '500px'
                        }}>
                            <h2 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>Create Notice</h2>
                            <form onSubmit={handleCreate}>
                                <div style={{ marginBottom: '1rem' }}>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: '500' }}>Title</label>
                                    <input
                                        type="text"
                                        value={newNotice.title}
                                        onChange={e => setNewNotice({ ...newNotice, title: e.target.value })}
                                        required
                                        style={{
                                            width: '100%',
                                            padding: '0.75rem',
                                            borderRadius: '8px',
                                            border: '1px solid var(--border)',
                                            fontSize: '1rem'
                                        }}
                                    />
                                </div>
                                <div style={{ marginBottom: '1rem' }}>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: '500' }}>Audience</label>
                                    <select
                                        value={newNotice.targetAudience}
                                        onChange={e => setNewNotice({ ...newNotice, targetAudience: e.target.value })}
                                        style={{
                                            width: '100%',
                                            padding: '0.75rem',
                                            borderRadius: '8px',
                                            border: '1px solid var(--border)',
                                            fontSize: '1rem'
                                        }}
                                    >
                                        <option value="all">All Users</option>
                                        <option value="student">Students Only</option>
                                        <option value="teacher">Teachers Only</option>
                                    </select>
                                </div>
                                <div style={{ marginBottom: '1.5rem' }}>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: '500' }}>Upload PPT / Document</label>
                                    <input
                                        type="file"
                                        required
                                        accept=".ppt,.pptx,.pdf,.doc,.docx"
                                        onChange={e => setSelectedFile(e.target.files[0])}
                                        style={{
                                            width: '100%',
                                            padding: '0.75rem',
                                            borderRadius: '8px',
                                            border: '1px solid var(--border)',
                                            fontSize: '1rem'
                                        }}
                                    />
                                </div>
                                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                                    <button
                                        type="button"
                                        onClick={() => setShowModal(false)}
                                        style={{
                                            padding: '0.75rem 1.5rem',
                                            color: 'var(--text-secondary)',
                                            fontWeight: '500',
                                            background: 'none',
                                            border: 'none',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        style={{
                                            padding: '0.75rem 1.5rem',
                                            background: 'var(--primary)',
                                            color: 'white',
                                            borderRadius: '8px',
                                            fontWeight: '600',
                                            border: 'none',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        Post Notice
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </Layout>
    );
};

export default Notices;
