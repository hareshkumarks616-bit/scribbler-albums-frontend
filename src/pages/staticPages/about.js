// material-ui
import { 
  Typography, 
  Box, 
  Grid, 
  Divider, 
  Chip, 
  Stack, 
  Button, 
  Avatar 
} from '@mui/material';
import { useTheme } from '@mui/material/styles';

// project import
import MainCard from 'components/MainCard';

// assets / icons
import { MailOutlined, EnvironmentOutlined, ReadOutlined, CodeOutlined } from '@ant-design/icons';

const AboutPage = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <MainCard title="About Scribbler">
      <Box sx={{ p: { xs: 1, sm: 2 } }}>
        {/* Header Section */}
        <Grid container spacing={3} alignItems="center">
          <Grid item xs={12} sm="auto">
            <Avatar 
              sx={{ 
                width: 80, 
                height: 80, 
                bgcolor: theme.palette.primary.main,
                fontSize: '2rem'
              }}
            >
              HK
            </Avatar>
          </Grid>
          <Grid item xs={12} sm>
            <Typography variant="h4" gutterBottom>
              Created and maintained by Hareshkumar K.S.
            </Typography>
            <Typography variant="subtitle1" color="textSecondary">
              A space for developers to share knowledge, publish findings, and explore technology.
            </Typography>
          </Grid>
        </Grid>

        <Divider sx={{ my: 3 }} />

        {/* Developer Profile */}
        <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <CodeOutlined /> Developer Profile
        </Typography>
        <Typography variant="body1" paragraph color="textSecondary">
          I am a motivated final-year Electronics and Communication Engineering (ECE) student at Ramco Institute of Technology, maintaining a solid 7.1 GPA. I have a strong foundation in C, C++, Java, Data Structures, Algorithms, and Object-Oriented Programming.
        </Typography>
        <Typography variant="body1" paragraph color="textSecondary">
          Currently, I am actively seeking entry-level core software, product engineering, and VLSI roles—specifically targeting innovative organizations like VVDN Technologies and Innosilica. I aim to apply my problem-solving skills, analytical thinking, and adaptability in a professional setting.
        </Typography>

        <Divider sx={{ my: 3 }} />

        {/* Experience & Research */}
        <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <ReadOutlined /> Experience & Research
        </Typography>
        
        <Box sx={{ mt: 2, mb: 3 }}>
          <Typography variant="h6">5G Network Performance Analysis</Typography>
          <Typography variant="subtitle2" color="primary" gutterBottom>
            ICFACT-2026 International Conference
          </Typography>
          <Typography variant="body2" color="textSecondary" paragraph>
            Simulated 5G and LTE networks on Ubuntu using NS-3 to analyze key metrics like latency, throughput, and packet loss.
          </Typography>
          <Button variant="outlined" size="small" color="primary">
            View IEEE Xplore Publication
          </Button>
        </Box>

        <Box sx={{ mb: 2 }}>
          <Typography variant="h6">Embedded Systems Intern</Typography>
          <Typography variant="subtitle2" color="textSecondary" gutterBottom>
            R Sun Technology, Madurai | Jul 2025 - Aug 2025
          </Typography>
          <Typography variant="body2" color="textSecondary">
            Developed and debugged embedded C programs for microcontroller-based applications. Contributed to group projects including a Smart Parking System (using Wokwi simulation, ultrasonic sensors, and 16x2 LCD) and an Automated Dustbin.
          </Typography>
        </Box>

        <Divider sx={{ my: 3 }} />

        {/* Technical Skills */}
        <Typography variant="h5" gutterBottom>
          Technical Skills
        </Typography>
        
        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid item xs={12} sm={4}>
            <Typography variant="subtitle1" gutterBottom>Languages</Typography>
            <Stack direction="row" flexWrap="wrap" gap={1}>
              {['C', 'C++', 'Embedded C', 'Java', 'Python'].map((skill) => (
                <Chip 
                  key={skill} 
                  label={skill} 
                  size="small" 
                  sx={{ 
                    bgcolor: isDark ? 'transparent' : 'primary.lighter',
                    color: isDark ? 'primary.light' : 'primary.main',
                    border: isDark ? '1px solid' : 'none',
                    borderColor: 'primary.dark'
                  }} 
                />
              ))}
            </Stack>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography variant="subtitle1" gutterBottom>Core Concepts</Typography>
            <Stack direction="row" flexWrap="wrap" gap={1}>
              {['DSA', 'OOPs', 'OS Fundamentals', 'Digital Logic'].map((skill) => (
                <Chip 
                  key={skill} 
                  label={skill} 
                  size="small" 
                  sx={{ 
                    bgcolor: isDark ? 'transparent' : 'secondary.lighter',
                    color: isDark ? 'secondary.light' : 'secondary.main',
                    border: isDark ? '1px solid' : 'none',
                    borderColor: 'secondary.dark'
                  }} 
                />
              ))}
            </Stack>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography variant="subtitle1" gutterBottom>Tools & Platforms</Typography>
            <Stack direction="row" flexWrap="wrap" gap={1}>
              {['NS-3', 'Spring Boot', 'Linux/Ubuntu', 'Git', 'MATLAB'].map((skill) => (
                <Chip 
                  key={skill} 
                  label={skill} 
                  size="small" 
                  sx={{ 
                    bgcolor: isDark ? 'transparent' : 'success.lighter',
                    color: isDark ? 'success.light' : 'success.main',
                    border: isDark ? '1px solid' : 'none',
                    borderColor: 'success.dark'
                  }} 
                />
              ))}
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ my: 3 }} />

        {/* Connect / Footer */}
        <Box sx={{ bgcolor: isDark ? '#141414' : 'grey.50', p: 2, borderRadius: 2 }}>
          <Typography variant="h6" gutterBottom>
            Let`&apos;`s Connect
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <MailOutlined style={{ color: theme.palette.primary.main }} />
              <Typography variant="body2">hareshkumarks616@gmail.com</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <EnvironmentOutlined style={{ color: theme.palette.primary.main }} />
              <Typography variant="body2">Srivilliputhur, Tamil Nadu</Typography>
            </Box>
          </Stack>
        </Box>

      </Box>
    </MainCard>
  );
};

export default AboutPage;