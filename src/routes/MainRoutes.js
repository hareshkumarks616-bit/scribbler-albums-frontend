import { lazy } from 'react';
import Loadable from 'components/Loadable';
import MainLayout from 'layout/MainLayout';

// render - pages
const AlbumsPage = Loadable(lazy(() => import('pages/albums/AlbumsPage')));
const AlbumAddPage = Loadable(lazy(() => import('pages/albums/albumAdd')));
const AlbumShowPage = Loadable(lazy(() => import('pages/albums/albumShow')));
const AlbumUploadPage = Loadable(lazy(() => import('pages/albums/albumUpload')));
const AlbumEditPage = Loadable(lazy(() => import('pages/albums/albumEdit')));
const PhotoEditPage = Loadable(lazy(() => import('pages/albums/photoEdit')));
const ProfilePage = Loadable(lazy(() => import('pages/profiles/Profile')));

// ✅ Admin Page Import
const UserManagementPage = Loadable(lazy(() => import('pages/admin/UserManagement')));

// Static Pages
const AboutPage = Loadable(lazy(() => import('pages/staticPages/about')));
const PrivacyPolicyPage = Loadable(lazy(() => import('pages/staticPages/PrivacyPolicy')));

const MainRoutes = {
  path: '/',
  element: <MainLayout />,
  children: [
    { path: '/', element: <AlbumsPage /> },
    { path: 'album-add', element: <AlbumAddPage /> },
    { path: 'album/:id', element: <AlbumShowPage /> },
    { path: 'album/:id/upload', element: <AlbumUploadPage /> },
    
    { path: 'album/edit/:id', element: <AlbumEditPage /> },
    { path: 'photo/edit/:id', element: <PhotoEditPage /> },
    
    { path: 'profile', element: <ProfilePage /> },
    
    // ✅ Make sure the Admin route is right here!
    { path: 'admin/users', element: <UserManagementPage /> },
    
    { path: 'about', element: <AboutPage /> },
    { path: 'privacy-policy', element: <PrivacyPolicyPage /> },
    
    // The 404 route MUST be the very last thing in this list
    { path: '*', element: <div>404 - Page Not Found</div> }
  ]
};

export default MainRoutes;