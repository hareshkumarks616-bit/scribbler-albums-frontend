import React from 'react';
import { Typography } from '@mui/material';
import MainCard from 'components/MainCard';

const DashboardDefault = () => {
  return (
    <MainCard title="Dashboard">
      <Typography variant="body2" color="textSecondary">
        This is your dashboard workspace. Content goes here!
      </Typography>
    </MainCard>
  );
};

export default DashboardDefault;