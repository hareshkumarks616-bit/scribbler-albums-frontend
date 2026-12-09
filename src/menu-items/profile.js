import { UserOutlined, TeamOutlined, SafetyCertificateOutlined } from '@ant-design/icons';

const icons = { UserOutlined, TeamOutlined, SafetyCertificateOutlined };

// Check if user is admin to show the panel
const isAdmin = localStorage.getItem('role')?.includes('ADMIN');

const profile = {
  id: 'group-profile',
  title: 'Profile Management',
  type: 'group',
  children: [
    {
      id: 'profile',
      title: 'My Profile',
      type: 'item',
      url: '/profile',
      icon: icons.UserOutlined
    },
    // ✅ Add the Admin Panel dynamically
    ...(isAdmin ? [{
      id: 'admin-users',
      title: 'Manage Users',
      type: 'item',
      url: '/admin/users',
      icon: icons.SafetyCertificateOutlined
    }] : [])
  ]
};

export default profile;