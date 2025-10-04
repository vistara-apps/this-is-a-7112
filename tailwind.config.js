/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(262, 90%, 58%)',
        'primary-hover': 'hsl(262, 90%, 48%)',
        accent: 'hsl(178, 80%, 45%)',
        'accent-muted': 'hsl(178, 60%, 65%)',
        bg: 'hsl(240, 15%, 6%)',
        surface: 'hsl(240, 12%, 12%)',
        'surface-elevated': 'hsl(240, 10%, 18%)',
        border: 'hsl(240, 8%, 24%)',
        text: 'hsl(0, 0%, 98%)',
        'text-muted': 'hsl(240, 5%, 65%)',
        success: 'hsl(142, 76%, 36%)',
        warning: 'hsl(38, 92%, 50%)',
        error: 'hsl(0, 84%, 60%)',
        slashed: 'hsl(0, 80%, 50%)',
        verified: 'hsl(142, 80%, 45%)',
      },
      fontFamily: {
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'Liberation Mono', 'Courier New', 'monospace'],
      },
      boxShadow: {
        'card': '0 8px 32px hsla(262, 90%, 10%, 0.24)',
        'elevated': '0 12px 48px hsla(262, 90%, 10%, 0.32)',
        'glow': '0 0 24px hsla(178, 80%, 45%, 0.3)',
      },
      animation: {
        'pulse-glow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
        'slide-up': 'slideUp 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}