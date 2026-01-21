/**
 * UI Design System Guide
 * Tổng hợp các design tokens và quy tắc UI cho toàn bộ project
 */

// ==================== CONTAINER ====================
export const container = {
    // Max width cho các container
    maxWidth: {
        sm: "max-w-screen-sm",   // ~640px
        md: "max-w-screen-md",   // ~768px
        lg: "max-w-screen-lg",   // ~1024px
        xl: "max-w-screen-xl",   // ~1280px
        "2xl": "max-w-screen-2xl", // ~1536px
        full: "max-w-full",
    },

    // Padding cho container
    padding: {
        mobile: "px-4",     // 16px
        tablet: "px-6",     // 24px
        desktop: "px-8",    // 32px
        default: "px-4 md:px-6 lg:px-8", // responsive
    },

    // Container presets
    presets: {
        default: "max-w-screen-xl mx-auto px-4 md:px-6 lg:px-8",
        narrow: "max-w-screen-lg mx-auto px-4 md:px-6",
        wide: "max-w-screen-2xl mx-auto px-4 md:px-6 lg:px-8",
        full: "w-full px-4 md:px-6 lg:px-8",
    }
} as const;

// ==================== SPACING ====================
export const spacing = {
    // Section spacing (khoảng cách giữa các section)
    section: {
        xs: "py-8",       // 32px
        sm: "py-12",      // 48px
        md: "py-16",      // 64px
        lg: "py-20",      // 80px
        xl: "py-24",      // 96px
        "2xl": "py-32",   // 128px
    },

    // Component spacing (khoảng cách giữa các component)
    component: {
        xs: "space-y-2",   // 8px
        sm: "space-y-4",   // 16px
        md: "space-y-6",   // 24px
        lg: "space-y-8",   // 32px
        xl: "space-y-12",  // 48px
    },

    // Grid gaps
    grid: {
        xs: "gap-2",      // 8px
        sm: "gap-4",      // 16px
        md: "gap-6",      // 24px
        lg: "gap-8",      // 32px
        xl: "gap-12",     // 48px
    },

    // Stack spacing (cho flex/stack layouts)
    stack: {
        horizontal: {
            xs: "space-x-2",
            sm: "space-x-4",
            md: "space-x-6",
            lg: "space-x-8",
        },
        vertical: {
            xs: "space-y-2",
            sm: "space-y-4",
            md: "space-y-6",
            lg: "space-y-8",
        }
    }
} as const;

// ==================== TYPOGRAPHY ====================
export const typography = {
    // Font families
    font: {
        sans: "font-sans",
        mono: "font-mono",
    },

    // Headings
    heading: {
        h1: "text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight",
        h2: "text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight",
        h3: "text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight",
        h4: "text-xl md:text-2xl lg:text-3xl font-semibold tracking-tight",
        h5: "text-lg md:text-xl lg:text-2xl font-semibold",
        h6: "text-base md:text-lg lg:text-xl font-semibold",
    },

    // Body text
    body: {
        lg: "text-lg leading-relaxed",
        base: "text-base leading-relaxed",
        sm: "text-sm leading-relaxed",
        xs: "text-xs leading-relaxed",
    },

    // Display text (for hero sections)
    display: {
        xl: "text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight",
        lg: "text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight",
        md: "text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight",
    },

    // Text styles
    style: {
        muted: "text-muted-foreground",
        subtle: "text-gray-600 dark:text-gray-400",
        emphasis: "font-semibold",
        lead: "text-xl text-muted-foreground",
        small: "text-sm font-medium leading-none",
        large: "text-lg font-semibold",
    },

    // Line clamp
    clamp: {
        1: "line-clamp-1",
        2: "line-clamp-2",
        3: "line-clamp-3",
        4: "line-clamp-4",
    }
} as const;

// ==================== COLORS ====================
export const colors = {
    // Text colors
    text: {
        primary: "text-foreground",
        secondary: "text-muted-foreground",
        muted: "text-muted-foreground",
        accent: "text-accent-foreground",
        destructive: "text-destructive",
    },

    // Background colors
    background: {
        primary: "bg-background",
        secondary: "bg-secondary",
        muted: "bg-muted",
        accent: "bg-accent",
        destructive: "bg-destructive",
        card: "bg-card",
    },

    // Border colors
    border: {
        default: "border-border",
        input: "border-input",
        muted: "border-muted",
    },

    // Preset combinations
    presets: {
        card: "bg-card text-card-foreground border border-border",
        muted: "bg-muted text-muted-foreground",
        accent: "bg-accent text-accent-foreground",
        primary: "bg-primary text-primary-foreground",
        destructive: "bg-destructive text-destructive-foreground",
    }
} as const;

// ==================== BORDERS & RADIUS ====================
export const borders = {
    radius: {
        none: "rounded-none",
        sm: "rounded-sm",
        md: "rounded-md",
        lg: "rounded-lg",
        xl: "rounded-xl",
        "2xl": "rounded-2xl",
        full: "rounded-full",
    },

    width: {
        default: "border",
        0: "border-0",
        2: "border-2",
        4: "border-4",
    }
} as const;

// ==================== SHADOWS ====================
export const shadows = {
    sm: "shadow-sm",
    md: "shadow-md",
    lg: "shadow-lg",
    xl: "shadow-xl",
    "2xl": "shadow-2xl",
    none: "shadow-none",
} as const;

// ==================== TRANSITIONS ====================
export const transitions = {
    default: "transition-all duration-200",
    fast: "transition-all duration-150",
    slow: "transition-all duration-300",
    colors: "transition-colors duration-200",
    transform: "transition-transform duration-200",
} as const;

// ==================== COMMON PATTERNS ====================
export const patterns = {
    // Flex patterns
    flex: {
        center: "flex items-center justify-center",
        between: "flex items-center justify-between",
        start: "flex items-center justify-start",
        end: "flex items-center justify-end",
        col: "flex flex-col",
        colCenter: "flex flex-col items-center justify-center",
    },

    // Grid patterns
    grid: {
        cols2: "grid grid-cols-1 md:grid-cols-2",
        cols3: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
        cols4: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
        auto: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
    },

    // Position patterns
    absolute: {
        center: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
        topLeft: "absolute top-0 left-0",
        topRight: "absolute top-0 right-0",
        bottomLeft: "absolute bottom-0 left-0",
        bottomRight: "absolute bottom-0 right-0",
    },

    // Common component patterns
    input: "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",

    textarea: "flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
} as const;

// ==================== HELPER FUNCTION ====================
/**
 * Combine multiple class strings
 */
export function cx(...classes: (string | undefined | null | false)[]): string {
    return classes.filter(Boolean).join(' ');
}

/**
 * Export all as default for easy importing
 */
export const uiGuide = {
    container,
    spacing,
    typography,
    colors,
    borders,
    shadows,
    transitions,
    patterns,
    cx,
} as const;

export default uiGuide;
