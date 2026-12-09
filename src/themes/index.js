import PropTypes from 'prop-types';
import { useMemo } from 'react';

// material-ui
import { CssBaseline, StyledEngineProvider } from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';

// project import
import Palette from './palette';
import Typography from './typography';
import CustomShadows from './shadows';
import componentsOverride from './overrides';

// ==============================|| DEFAULT THEME - MAIN ||============================== //

export default function ThemeCustomization({ children }) {
    const theme = Palette('light', 'default');

    // Read your Dark Mode toggle state
    const isDarkMode = localStorage.getItem('themeMode') === 'dark';

    const themeOptions = useMemo(
        () => ({
            breakpoints: {
                values: {
                    xs: 0,
                    sm: 768,
                    md: 1024,
                    lg: 1266,
                    xl: 1536
                }
            },
            direction: 'ltr',
            mixins: {
                toolbar: {
                    minHeight: 60,
                    paddingTop: 8,
                    paddingBottom: 8
                }
            },
            palette: {
                ...theme.palette,
                // Force Material-UI into Dark Mode
                mode: isDarkMode ? 'dark' : 'light',
                
                // ✅ Inject precise dark colors matching your screenshots
                ...(isDarkMode && {
                    background: {
                        default: '#000000', // Deep black for main background
                        paper: '#141414'    // Slightly elevated dark for sidebar/cards
                    },
                    text: {
                        primary: '#e6e6e6', // Crisp off-white for main text
                        secondary: '#8c8c8c'// Soft gray for icons/subtitles
                    },
                    divider: '#303030',     // Dark grey vertical lines/dividers
                    action: {
                        disabled: '#5c5c5c',          // Dark grey text for "Protected"
                        disabledBackground: '#1f1f1f' // Subtle dark background for "Protected"
                    }
                })
            },
            customShadows: CustomShadows(theme),
            typography: Typography(`'Public Sans', sans-serif`)
        }),
        [theme, isDarkMode]
    );

    const themes = createTheme(themeOptions);
    themes.components = componentsOverride(themes);

    return (
        <StyledEngineProvider injectFirst>
            <ThemeProvider theme={themes}>
                <CssBaseline />
                {children}
            </ThemeProvider>
        </StyledEngineProvider>
    );
}

ThemeCustomization.propTypes = {
    children: PropTypes.node
};