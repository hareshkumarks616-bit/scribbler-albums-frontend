import { InfoCircleOutlined, LockOutlined } from '@ant-design/icons';

const icons = {
  InfoCircleOutlined,
  LockOutlined
};

const support = {
  id: 'support',
  title: 'Support',
  type: 'group',
  children: [
    {
      id: 'about',
      title: 'About',
      type: 'item',
      url: '/about',
      icon: icons.InfoCircleOutlined
    },
    {
      id: 'privacy-policy',
      title: 'Privacy Policy',
      type: 'item',
      url: '/privacy-policy',
      icon: icons.LockOutlined
    }
  ]
};

export default support;