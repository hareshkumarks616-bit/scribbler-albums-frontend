import { QuestionOutlined, LockOutlined } from '@ant-design/icons';

const icons = {
  QuestionOutlined,
  LockOutlined
};

const pages = {
  id: 'pages',
  title: 'Pages',
  type: 'group',
  children: [
    {
      id: 'About',
      title: 'About',
      type: 'item',
      url: '/about',
      icon: icons.QuestionOutlined
    },
    {
      id: 'PrivacyPolicy',
      title: 'Privacy Policy',
      type: 'item',
      url: '/privacy-policy',
      icon: icons.LockOutlined // Using a lock icon for privacy!
    }
  ]
};

export default pages;