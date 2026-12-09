import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Card, CardContent, Typography, Grid, CircularProgress, Box } from '@mui/material';
import MainCard from 'components/MainCard';
import { fetchGetData } from '../../client/client';
import AskAiAlbums from "../../components/AskAiAlbums";


const brightPopColors = [
  '#FF3E4D','#FF5635','#FFAB00','#36B37E','#00B8D9','#0052CC','#253858','#0067B1'
];
const getRandomColor = () => brightPopColors[Math.floor(Math.random() * brightPopColors.length)];

const AlbumsPage = () => {
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  
  // ✅ Read the search term directly from the URL
  const [searchParams] = useSearchParams();
  const searchTerm = searchParams.get('search') || '';

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return navigate('/login', { replace: true });

    const fetchData = async () => {
      try {
        const data = await fetchGetData('/albums'); 
        setAlbums(data || []);
      } catch (error) {
        console.error('Error fetching albums:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [navigate]);

  // ✅ Filter based on the top navbar's input
  const filteredAlbums = albums.filter((album) =>
    album.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <Box textAlign="center" mt={4}><CircularProgress /></Box>;

  return (
    <>
     <AskAiAlbums />
    <MainCard title="Albums">
      {!filteredAlbums.length ? (
        <Typography align="center">No albums found.</Typography>
      ) : (
        <Grid container spacing={2}>
          {filteredAlbums.map((album) => (
            <Grid item key={album.id} xs={12} sm={6} md={4} lg={3}>
              <Card
                onClick={() => navigate(`/album/${album.id}`)}
                sx={{
                  backgroundColor: getRandomColor(),
                  padding: 2, height: 120, display: 'flex', alignItems: 'center',
                  justifyContent: 'center', cursor: 'pointer', transition: '0.3s',
                  '&:hover': { transform: 'scale(1.05)' }
                }}
              >
                <CardContent>
                  <Typography variant="h5" sx={{ color: 'white', textAlign: 'center' }}>
                    {album.name}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </MainCard>
   </>
  );
};

export default AlbumsPage;