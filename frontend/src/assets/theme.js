/**
 * Fashion Studio Theme Configuration
 * Contains color constants and theme settings for the application
 */

const theme = {
  // Primary Colors
  colors: {
    primary: '#e8c4c4', // Rose/dusty pink
    primaryDark: '#d6b0b0',
    primaryLight: '#f5dfdf',

    // Brand colors
    brand: {
      primary: '#005AE6',
      primaryDark: '#0047B3',
      primaryLight: '#3B82F6',
    },

    secondary: '#000000', // Black
    secondaryLight: '#333333',

    // Background colors
    bgPrimary: '#ffffff',
    bgSecondary: '#f9f9f9',
    bgAccent: '#e8c4c4',

    // Text colors
    textPrimary: '#000000',
    textSecondary: '#333333',
    textMuted: '#6b7280',
    textLight: '#ffffff',
  },

  // Font settings
  fonts: {
    body: "'Inter', sans-serif",
    heading: "'Inter', sans-serif",
  },

  // Button styles
  buttons: {
    primary: {
      background: '#000000',
      text: '#e8c4c4',
      hoverBackground: '#333333',
    },
    secondary: {
      background: '#e8c4c4',
      text: '#000000',
      hoverBackground: '#d6b0b0',
    },
  },

  // Border radius
  borderRadius: {
    sm: '0.25rem',
    md: '0.375rem',
    lg: '0.5rem',
    xl: '1rem',
  },

  // Shadows
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  },
};

export default theme;