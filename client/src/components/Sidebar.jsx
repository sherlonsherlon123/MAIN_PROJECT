import React from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    GraduationCap,
    Bell,
    UserCircle,
    LogOut,
    BookOpen,
    Calendar
} from 'lucide-react';
import '../styles/Sidebar.css';

const Sidebar = () => {
    const navigate = useNavigate();
    const location = useLocation();

    // Get user role from local storage or context (Simulated for now)
    const userRole = localStorage.getItem('role') || 'student'; // 'admin', 'teacher', 'student'

    // Define menu items based on role
    const getMenuItems = (role) => {
        const common = [
            { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: `/${role}-dashboard` },
            { icon: <BookOpen size={20} />, label: 'Resources', path: '/resources' },
            { icon: <Bell size={20} />, label: 'Notices', path: '/notices' },
            { icon: <UserCircle size={20} />, label: 'Profile', path: '/profile' },
        ];

        if (role === 'admin') {
            return [
                ...common,
                // { icon: <Users size={20} />, label: 'Teachers', path: '/teachers' },
                // { icon: <GraduationCap size={20} />, label: 'Students', path: '/students' },
            ];
        } else if (role === 'teacher') {
            return [
                ...common,
                // { icon: <BookOpen size={20} />, label: 'My Classes', path: '/classes' },
                // { icon: <Users size={20} />, label: 'Students', path: '/my-students' },
            ];
        } else {
            return [
                ...common,
                // { icon: <BookOpen size={20} />, label: 'My Courses', path: '/courses' },
                // { icon: <Calendar size={20} />, label: 'Timetable', path: '/timetable' },
            ];
        }
    };

    const menuItems = getMenuItems(userRole);

    const handleLogout = () => {
        localStorage.clear();
        navigate('/');
    };

    const isActive = (path) => location.pathname === path;

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <div className="logo-icon">
                    <GraduationCap size={24} color="white" />
                </div>
                <span className="logo-text">EduManage</span>
            </div>

            <nav className="sidebar-nav">
                {menuItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `nav-item ${isActive ? 'active' : ''}`
                        }
                    >
                        {item.icon}
                        <span>{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="sidebar-footer">
                <div className="user-profile">
                    <div className="user-avatar">
                        {localStorage.getItem('name')?.toLowerCase().includes('sherl') ? (
                            <img
                                src="/profile_sherlon.jpg"
                                alt="U"
                                style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }}
                            />
                        ) : localStorage.getItem('name')?.toLowerCase().includes('alan') ? (
                            <img
                                src="/profile_alan.jpg"
                                alt="U"
                                style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }}
                            />
                        ) : localStorage.getItem('name')?.toLowerCase().includes('bazil') ? (
                            <img
                                src="/profile_bazil.jpg"
                                alt="U"
                                style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }}
                            />
                        ) : localStorage.getItem('name')?.toLowerCase().includes('jacob') ? (
                            <img
                                src="/profile_jacob.jpg"
                                alt="U"
                                style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }}
                            />
                        ) : localStorage.getItem('name')?.toLowerCase().includes('amal') ? (
                            <img
                                src="/profile_amal.jpg"
                                alt="U"
                                style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }}
                            />
                        ) : localStorage.getItem('name')?.toLowerCase().includes('rose') ? (
                            <img
                                src="/profile_rose.jpg"
                                alt="U"
                                style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }}
                            />
                        ) : (
                            localStorage.getItem('name')?.charAt(0) || 'U'
                        )}
                    </div>
                    <div className="user-info">
                        <span className="user-name">{localStorage.getItem('name') || 'User'}</span>
                        <span className="user-role">{userRole.toUpperCase()}</span>
                    </div>
                </div>
                <button className="logout-btn" onClick={handleLogout}>
                    <LogOut size={18} />
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
