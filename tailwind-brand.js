/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // PLR DRIVE Brand Colors
        brand: {
          navy: {
            DEFAULT: '#0F172A',    // Primary brand color
            50: '#F8FAFC',
            100: '#F1F5F9',
            200: '#E2E8F0',
            300: '#CBD5E1',
            400: '#94A3B8',
            500: '#64748B',
            600: '#475569',
            700: '#334155',
            800: '#1E293B',
            900: '#0F172A',        // Primary
            950: '#020617',
          },
          blue: {
            DEFAULT: '#3B82F6',    // Accent/Action color
            50: '#EFF6FF',
            100: '#DBEAFE',
            200: '#BFDBFE',
            300: '#93C5FD',
            400: '#60A5FA',
            500: '#3B82F6',        // Accent
            600: '#2563EB',
            700: '#1D4ED8',
            800: '#1E40AF',
            900: '#1E3A8A',
          },
          emerald: {
            DEFAULT: '#10B981',    // Success/Premium
            50: '#ECFDF5',
            100: '#D1FAE5',
            200: '#A7F3D0',
            300: '#6EE7B7',
            400: '#34D399',
            500: '#10B981',        // Success
            600: '#059669',
            700: '#047857',
            800: '#065F46',
            900: '#064E3B',
          },
          amber: {
            DEFAULT: '#F59E0B',    // Urgency/Highlight
            50: '#FFFBEB',
            100: '#FEF3C7',
            200: '#FDE68A',
            300: '#FCD34D',
            400: '#FBBF24',
            500: '#F59E0B',        // Urgency
            600: '#D97706',
            700: '#B45309',
            800: '#92400E',
            900: '#78350F',
          },
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Courier New', 'monospace'],
      },
      fontSize: {
        // Hero & Large Headings
        'hero': ['3.5rem', { lineHeight: '1.1', fontWeight: '700' }],       // 56px
        'hero-mobile': ['2.5rem', { lineHeight: '1.1', fontWeight: '700' }], // 40px
        
        // Headings
        'h1': ['2.5rem', { lineHeight: '1.2', fontWeight: '700' }],         // 40px
        'h2': ['1.875rem', { lineHeight: '1.3', fontWeight: '600' }],       // 30px
        'h3': ['1.5rem', { lineHeight: '1.4', fontWeight: '600' }],         // 24px
        'h4': ['1.25rem', { lineHeight: '1.5', fontWeight: '600' }],        // 20px
        
        // Body
        'body-lg': ['1.125rem', { lineHeight: '1.7', fontWeight: '400' }],  // 18px
        'body': ['1rem', { lineHeight: '1.7', fontWeight: '400' }],         // 16px
        'body-sm': ['0.875rem', { lineHeight: '1.6', fontWeight: '400' }],  // 14px
        'caption': ['0.75rem', { lineHeight: '1.5', fontWeight: '500' }],   // 12px
      },
      borderRadius: {
        'card': '12px',         // Product cards, containers
        'button': '8px',        // Buttons, CTAs
        'input': '6px',         // Form inputs
        'badge': '4px',         // Small badges, tags
      },
      boxShadow: {
        // Elevation system
        'card': '0 1px 2px rgba(0, 0, 0, 0.05)',
        'card-hover': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'dropdown': '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        'modal': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        'overlay': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      spacing: {
        '18': '4.5rem',   // 72px - custom spacing
        '88': '22rem',    // 352px
        '100': '25rem',   // 400px
      },
      maxWidth: {
        'content': '1280px',  // Max content width
        'readable': '65ch',   // Max line length for readability
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
}
