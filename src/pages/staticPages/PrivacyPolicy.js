// material-ui
import { Typography, Box, Divider } from '@mui/material';

// project import
import MainCard from 'components/MainCard';

const PrivacyPolicy = () => {
  return (
    <MainCard title="Privacy Policy for ScribblerBlogs">
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        
        <Typography variant="body1">
          <strong>Effective Date:</strong> {new Date().toLocaleDateString()}
        </Typography>

        <Typography variant="body2" color="textSecondary">
          Welcome to ScribblerBlogs. We are committed to protecting your personal information and your right to privacy. 
          This Privacy Policy explains how we collect, use, and safeguard your information when you use our full-stack 
          content management platform.
        </Typography>

        <Divider sx={{ my: 1 }} />

        <Typography variant="h5" color="textPrimary">
          1. Information We Collect
        </Typography>
        <Typography variant="body2" color="textSecondary">
          We collect personal information that you voluntarily provide to us when you register on ScribblerBlogs. 
          Because our platform utilizes strict Role-Based Access Control (RBAC) and user hierarchies, the information we collect includes:
        </Typography>
        <Box component="ul" sx={{ mt: 0, mb: 0, pl: 3, color: 'text.secondary', '& li': { mb: 0.5, typography: 'body2' } }}>
          <li><strong>Account Credentials:</strong> Usernames, email addresses, and encrypted passwords.</li>
          <li><strong>Role and Hierarchy Data:</strong> Information regarding your assigned access level (e.g., Admin, Author, Reader) to enforce secure platform boundaries.</li>
          <li><strong>User-Generated Content:</strong> Articles, blogs, comments, and media you publish through our content management system.</li>
        </Box>

        <Typography variant="h5" color="textPrimary" sx={{ mt: 1 }}>
          2. How We Use Your Information
        </Typography>
        <Typography variant="body2" color="textSecondary">
          We process your information to provide, improve, and administer our platform. Specifically, we use your data to:
        </Typography>
        <Box component="ul" sx={{ mt: 0, mb: 0, pl: 3, color: 'text.secondary', '& li': { mb: 0.5, typography: 'body2' } }}>
          <li>Authenticate your identity and securely manage your session using industry-standard security protocols.</li>
          <li>Enforce strict modularity and access controls, ensuring users can only interact with content permitted by their hierarchical role.</li>
          <li>Dynamically generate and deliver optimized, paginated content feeds tailored to the platform`&apos;`s user base.</li>
        </Box>

        <Typography variant="h5" color="textPrimary" sx={{ mt: 1 }}>
          3. Data Security and Integrity
        </Typography>
        <Typography variant="body2" color="textSecondary">
          We have implemented appropriate technical and organizational security measures designed to protect the security 
          of any personal information we process. Our backend architecture utilizes robust frameworks to validate API endpoints, 
          ensuring business logic integrity and preventing unauthorized data access or modification. However, please remember 
          that no electronic transmission over the internet or information storage technology can be guaranteed to be 100% secure.
        </Typography>

        <Typography variant="h5" color="textPrimary" sx={{ mt: 1 }}>
          4. Sharing Your Information
        </Typography>
        <Typography variant="body2" color="textSecondary">
          We do not sell, trade, or rent your personal identification information to others. We may share generic aggregated 
          demographic information not linked to any personal identification information regarding visitors and users with our 
          business partners and trusted affiliates for the purposes outlined above.
        </Typography>

        <Typography variant="h5" color="textPrimary" sx={{ mt: 1 }}>
          5. Your Privacy Rights
        </Typography>
        <Typography variant="body2" color="textSecondary">
          Depending on your location and the applicable laws, you may have the right to request access to the personal 
          information we collect from you, change that information, or delete it in some circumstances. To request to 
          review, update, or delete your personal information, please contact our support team.
        </Typography>

        <Divider sx={{ my: 1 }} />

        <Typography variant="h5" color="textPrimary">
          Contact Us
        </Typography>
        <Typography variant="body2" color="textSecondary">
          If you have questions or comments about this notice, you may email us at privacy@scribblerblogs.com.
        </Typography>
      </Box>
    </MainCard>
  );
};

export default PrivacyPolicy;