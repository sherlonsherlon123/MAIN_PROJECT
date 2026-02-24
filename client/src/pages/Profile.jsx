import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Layout from '../components/Layout';
import {
    User,
    Mail,
    Phone,
    MapPin,
    Calendar,
    Shield,
    Edit3,
    Camera
} from 'lucide-react';
import toast from 'react-hot-toast';

const Profile = () => {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const role = localStorage.getItem('role');

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const token = localStorage.getItem('token');
            const headers = { 'x-auth-token': token };

            // Re-using existing profile endpoints
            let endpoint = role === 'student' ? 'student/profile' : 'auth/me';
            // Actually, let's look at authRoutes to see if there is a general /me
            // If not, I'll just fetch based on role.

            const res = await axios.get(`http://localhost:5001/api/${role}/profile`, { headers });
            setProfile(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            toast.error('Failed to load profile');
            setLoading(false);
        }
    };

    if (loading) return <Layout><div style={styles.loading}>Loading profile...</div></Layout>;

    return (
        <Layout>
            <div style={styles.container}>
                <div style={styles.header}>
                    <h1 style={styles.title}>My Profile</h1>
                    <button style={styles.editBtn}>
                        <Edit3 size={18} /> Edit Profile
                    </button>
                </div>

                <div style={styles.profileGrid}>
                    {/* Profile Summary */}
                    <div style={styles.mainCard}>
                        <div style={styles.banner}></div>
                        <div style={styles.profileInfo}>
                            <div style={styles.avatarWrapper}>
                                <div style={styles.avatarLarge}>
                                    {profile?.name?.toLowerCase().includes('sherl') ? (
                                        <img
                                            src="/profile_sherlon.jpg"
                                            alt="Profile"
                                            style={{ width: '100%', height: '100%', borderRadius: '24px', objectFit: 'cover' }}
                                        />
                                    ) : profile?.name?.toLowerCase().includes('alan') ? (
                                        <img
                                            src="/profile_alan.jpg"
                                            alt="Profile"
                                            style={{ width: '100%', height: '100%', borderRadius: '24px', objectFit: 'cover' }}
                                        />
                                    ) : profile?.name?.toLowerCase().includes('bazil') ? (
                                        <img
                                            src="/profile_bazil.jpg"
                                            alt="Profile"
                                            style={{ width: '100%', height: '100%', borderRadius: '24px', objectFit: 'cover' }}
                                        />
                                    ) : profile?.name?.toLowerCase().includes('jacob') ? (
                                        <img
                                            src="/profile_jacob.jpg"
                                            alt="Profile"
                                            style={{ width: '100%', height: '100%', borderRadius: '24px', objectFit: 'cover' }}
                                        />
                                    ) : profile?.name?.toLowerCase().includes('amal') ? (
                                        <img
                                            src="/profile_amal.jpg"
                                            alt="Profile"
                                            style={{ width: '100%', height: '100%', borderRadius: '24px', objectFit: 'cover' }}
                                        />
                                    ) : profile?.name?.toLowerCase().includes('rose') ? (
                                        <img
                                            src="/profile_rose.jpg"
                                            alt="Profile"
                                            style={{ width: '100%', height: '100%', borderRadius: '24px', objectFit: 'cover' }}
                                        />
                                    ) : (
                                        profile?.name?.charAt(0)
                                    )}
                                    <div style={styles.cameraBtn}>
                                        <Camera size={14} color="white" />
                                    </div>
                                </div>
                            </div>
                            <div style={styles.userDetails}>
                                <h2 style={styles.userName}>{profile?.name}</h2>
                                <p style={styles.userRole}>{role.toUpperCase()}</p>
                            </div>
                        </div>

                        <div style={styles.detailsGrid}>
                            <div style={styles.detailItem}>
                                <Mail size={18} color="#6B7280" />
                                <div>
                                    <p style={styles.detailLabel}>Email Address</p>
                                    <p style={styles.detailValue}>{profile?.email}</p>
                                </div>
                            </div>
                            <div style={styles.detailItem}>
                                <Shield size={18} color="#6B7280" />
                                <div>
                                    <p style={styles.detailLabel}>Verification ID</p>
                                    <p style={styles.detailValue}>{profile?.registerNumber || profile?.teacherId || 'N/A'}</p>
                                </div>
                            </div>
                            <div style={styles.detailItem}>
                                <Phone size={18} color="#6B7280" />
                                <div>
                                    <p style={styles.detailLabel}>Phone Number</p>
                                    <p style={styles.detailValue}>+1 (555) 000-0000</p>
                                </div>
                            </div>
                            <div style={styles.detailItem}>
                                <MapPin size={18} color="#6B7280" />
                                <div>
                                    <p style={styles.detailLabel}>Department / Class</p>
                                    <p style={styles.detailValue}>{profile?.className || profile?.department || 'General'}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Secondary Metrics */}
                    <div style={styles.sideCol}>
                        <div style={styles.card}>
                            <h3 style={styles.cardTitle}>Account Security</h3>
                            <div style={styles.securityItem}>
                                <div style={styles.statusDot}></div>
                                <span>Two-Factor Authentication</span>
                                <span style={styles.off}>Off</span>
                            </div>
                            <div style={styles.securityItem}>
                                <div style={{ ...styles.statusDot, background: '#10B981' }}></div>
                                <span>Email Verified</span>
                                <span style={styles.on}>On</span>
                            </div>
                            <button style={styles.passwordBtn}>Change Password</button>
                        </div>

                        <div style={styles.card}>
                            <h3 style={styles.cardTitle}>Academic Summary</h3>
                            <div style={styles.academicRow}>
                                <span style={styles.academicLabel}>Semester</span>
                                <span style={styles.academicValue}>{profile?.semester || '1'}</span>
                            </div>
                            <div style={styles.academicRow}>
                                <span style={styles.academicLabel}>Batch</span>
                                <span style={styles.academicValue}>2023-2027</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

const styles = {
    container: { padding: '2rem', maxWidth: '1200px', margin: '0 auto' },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' },
    title: { fontSize: '1.875rem', fontWeight: '700', color: '#111827', margin: 0 },
    editBtn: { display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.625rem 1.25rem', border: '1px solid #E5E7EB', background: 'white', borderRadius: '10px', fontSize: '0.875rem', fontWeight: '600', cursor: 'pointer' },

    profileGrid: { display: 'grid', gridTemplateColumns: '1fr 340px', gap: '2rem' },
    mainCard: { background: 'white', borderRadius: '20px', border: '1px solid #F3F4F6', boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1)', overflow: 'hidden' },
    banner: { height: '140px', background: 'linear-gradient(135deg, #FFE2E2 0%, #FECACA 100%)' },
    profileInfo: { padding: '0 2.5rem', marginBottom: '2.5rem', position: 'relative', marginTop: '-60px', display: 'flex', alignItems: 'flex-end', gap: '1.5rem' },
    avatarWrapper: { position: 'relative' },
    avatarLarge: { width: '120px', height: '120px', borderRadius: '24px', background: '#DC2626', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem', fontWeight: '800', border: '4px solid white', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' },
    cameraBtn: { position: 'absolute', bottom: '-10px', right: '-10px', width: '32px', height: '32px', background: '#111827', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '3px solid white', cursor: 'pointer' },
    userDetails: { paddingBottom: '0.5rem' },
    userName: { fontSize: '1.5rem', fontWeight: '800', color: '#111827', margin: 0 },
    userRole: { fontSize: '0.875rem', color: '#6B7280', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px', marginTop: '0.25rem' },

    detailsGrid: { padding: '2.5rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', borderTop: '1px solid #F3F4F6' },
    detailItem: { display: 'flex', gap: '1rem', alignItems: 'center' },
    detailLabel: { fontSize: '0.75rem', color: '#9CA3AF', fontWeight: '600', textTransform: 'uppercase', margin: 0 },
    detailValue: { fontSize: '0.9375rem', fontWeight: '600', color: '#374151', margin: 0 },

    sideCol: { display: 'flex', flexDirection: 'column', gap: '1.5rem' },
    card: { background: 'white', borderRadius: '20px', padding: '1.5rem', border: '1px solid #F3F4F6', boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1)' },
    cardTitle: { fontSize: '1rem', fontWeight: '700', color: '#111827', marginBottom: '1.25rem' },
    securityItem: { display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.875rem', color: '#374151', marginBottom: '1rem' },
    statusDot: { width: '8px', height: '8px', borderRadius: '50%', background: '#9CA3AF' },
    off: { marginLeft: 'auto', color: '#EF4444', fontWeight: '600', fontSize: '0.75rem' },
    on: { marginLeft: 'auto', color: '#10B981', fontWeight: '600', fontSize: '0.75rem' },
    passwordBtn: { width: '100%', marginTop: '0.5rem', padding: '0.75rem', background: '#F9FAFB', border: '1px solid #E5E7EB', borderRadius: '10px', fontSize: '0.875rem', fontWeight: '600', cursor: 'pointer' },

    academicRow: { display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' },
    academicLabel: { fontSize: '0.875rem', color: '#6B7280' },
    academicValue: { fontSize: '0.875rem', fontWeight: '600', color: '#111827' },

    loading: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', color: '#6B7280' }
};

export default Profile;
