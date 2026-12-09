// ==============================|| OVERRIDES - ICON BUTTON ||============================== //

export default function IconButton(theme) {
  const isDark = theme.palette.mode === 'dark';

  return {
    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          // ✅ Prevent aggressive white backgrounds globally in dark mode
          ...(isDark && {
            color: theme.palette.text.primary,
            '&:hover': {
              backgroundColor: '#262626'
            }
          })
        },
        sizeLarge: {
          width: theme.spacing(5.5),
          height: theme.spacing(5.5),
          fontSize: '1.25rem'
        },
        sizeMedium: {
          width: theme.spacing(4.5),
          height: theme.spacing(4.5),
          fontSize: '1rem'
        },
        sizeSmall: {
          width: theme.spacing(3.75),
          height: theme.spacing(3.75),
          fontSize: '0.75rem'
        }
      }
    }
  };
}