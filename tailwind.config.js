module.exports = {
    content: ["./src/**/*.{js,ts,jsx,tsx}", "./pages/**/*.{js,ts,jsx,tsx}"],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                'primary': 'var(--color-primary)',
                'secondary': 'var(--color-secondary)',
                'accent': 'var(--color-accent)',
                'dark-bg': 'var(--color-bg)',
                'card-bg': 'var(--color-card-bg)',
                'glass-bg': 'var(--color-glass-bg)',
                'text-main': 'var(--color-text-main)',
                'text-muted': 'var(--color-text-muted)',
                // Legacy mappings
                'neon-teal': 'var(--color-primary)',
                'neon-cyan': 'var(--color-secondary)',
                'neon-pink': 'var(--color-accent)',
            },
            fontFamily: {
                sans: ['var(--font-geist-sans)', 'sans-serif'],
                mono: ['var(--font-geist-mono)', 'monospace'],
                serif: ['var(--font-playfair)', 'serif'],
            },
            boxShadow: {
                'neon': '0 0 10px rgba(0, 242, 234, 0.5), 0 0 20px rgba(0, 242, 234, 0.3)',
                'neon-hover': '0 0 20px rgba(0, 242, 234, 0.8), 0 0 40px rgba(0, 242, 234, 0.4)',
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'hero-glow': 'conic-gradient(from 180deg at 50% 50%, #00F2EA 0deg, #00C4C7 180deg, #00F2EA 360deg)',
            }
        },
    },
    plugins: [],
};
