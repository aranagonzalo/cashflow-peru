/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: "class",
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "var(--color-background)", // gray-50 / near-black
                foreground: "var(--color-foreground)", // gray-900 / slate-100
                border: "var(--color-border)", // slate-200 / neutral-800
                input: "var(--color-input)", // slate-200 / neutral-800
                ring: "var(--color-ring)", // emerald-600
                card: {
                    DEFAULT: "var(--color-card)", // white / neutral-900
                    foreground: "var(--color-card-foreground)", // gray-900 / slate-100
                },
                popover: {
                    DEFAULT: "var(--color-popover)", // white / neutral-900
                    foreground: "var(--color-popover-foreground)", // gray-900 / slate-100
                },
                primary: {
                    DEFAULT: "var(--color-primary)", // emerald-600
                    foreground: "var(--color-primary-foreground)", // white
                },
                secondary: {
                    DEFAULT: "var(--color-secondary)", // teal-700
                    foreground: "var(--color-secondary-foreground)", // white
                },
                accent: {
                    DEFAULT: "var(--color-accent)", // amber-400
                    foreground: "var(--color-accent-foreground)", // gray-800
                },
                muted: {
                    DEFAULT: "var(--color-muted)", // slate-100 / neutral-800
                    foreground: "var(--color-muted-foreground)", // gray-500 / gray-400
                },
                destructive: {
                    DEFAULT: "var(--color-destructive)", // red-600
                    foreground: "var(--color-destructive-foreground)", // white
                },
                success: {
                    DEFAULT: "var(--color-success)", // emerald-500
                    foreground: "var(--color-success-foreground)", // white
                },
                warning: {
                    DEFAULT: "var(--color-warning)", // amber-400
                    foreground: "var(--color-warning-foreground)", // gray-800
                },
                error: {
                    DEFAULT: "var(--color-error)", // red-600
                    foreground: "var(--color-error-foreground)", // white
                },
                surface: {
                    DEFAULT: "var(--color-surface)", // white / neutral-900
                    foreground: "var(--color-surface-foreground)", // gray-900 / slate-100
                },
                "text-primary": "var(--color-text-primary)", // gray-900 / slate-100
                "text-secondary": "var(--color-text-secondary)", // gray-500 / gray-400
            },
            fontFamily: {
                heading: ["Lexend", "sans-serif"],
                body: ["Source Sans 3", "sans-serif"],
                caption: ["Inter", "sans-serif"],
                data: ["JetBrains Mono", "monospace"],
                sans: ["Source Sans 3", "sans-serif"],
                mono: ["JetBrains Mono", "monospace"],
            },
            fontSize: {
                display: ["2.25rem", { lineHeight: "1.2" }],
                "heading-1": ["1.875rem", { lineHeight: "1.25" }],
                "heading-2": ["1.5rem", { lineHeight: "1.3" }],
                "heading-3": ["1.25rem", { lineHeight: "1.4" }],
                "heading-4": ["1.125rem", { lineHeight: "1.5" }],
                caption: [
                    "0.875rem",
                    { lineHeight: "1.4", letterSpacing: "0.025em" },
                ],
            },
            borderRadius: {
                sm: "6px",
                md: "12px",
                lg: "18px",
                xl: "24px",
                DEFAULT: "12px",
            },
            spacing: {
                "18": "4.5rem",
                "22": "5.5rem",
            },
            boxShadow: {
                "elevation-0": "none",
                "elevation-1": "0 1px 3px rgba(0,0,0,0.08)",
                "elevation-2": "0 2px 6px rgba(0,0,0,0.10)",
                "elevation-3": "0 6px 12px rgba(0,0,0,0.12)",
                "elevation-4": "0 12px 24px rgba(0,0,0,0.14)",
                "elevation-5": "0 20px 40px -8px rgba(0,0,0,0.16)",
            },
            transitionTimingFunction: {
                standard: "cubic-bezier(0.4, 0, 0.2, 1)",
                spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
            },
            transitionDuration: {
                standard: "250ms",
            },
            zIndex: {
                navigation: "100",
                dropdown: "50",
                modal: "200",
                toast: "300",
            },
            minHeight: {
                touch: "44px",
            },
            minWidth: {
                touch: "44px",
            },
        },
    },
    plugins: [
        require("@tailwindcss/forms"),
        require("@tailwindcss/typography"),
    ],
};
