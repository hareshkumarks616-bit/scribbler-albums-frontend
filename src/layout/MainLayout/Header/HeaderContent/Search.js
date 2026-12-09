import { Box, FormControl, InputAdornment, OutlinedInput } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { SearchOutlined } from '@ant-design/icons';
import { useNavigate, useSearchParams } from 'react-router-dom';

const Search = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const currentSearch = searchParams.get('search') || '';

  const handleSearch = (event) => {
    const value = event.target.value;
    if (value) {
      navigate(`/?search=${value}`);
    } else {
      navigate(`/`);
    }
  };

  return (
    <Box sx={{ width: '100%', ml: { xs: 0, md: 1 } }}>
      <FormControl sx={{ width: { xs: '100%', md: 224 } }}>
        <OutlinedInput
          size="small"
          id="header-search"
          value={currentSearch}
          onChange={handleSearch}
          startAdornment={
            <InputAdornment position="start" sx={{ mr: -0.5 }}>
              <SearchOutlined style={{ color: isDark ? '#8c8c8c' : 'inherit' }} />
            </InputAdornment>
          }
          placeholder="Search albums..."
          sx={{
            // ✅ Force absolute dark mode backgrounds on the text inputs
            bgcolor: isDark ? '#141414' : 'common.white',
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: isDark ? '#303030' : 'grey.300'
            },
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: isDark ? '#5c5c5c' : 'primary.main'
            }
          }}
        />
      </FormControl>
    </Box>
  );
};

export default Search;