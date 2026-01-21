import React from 'react';
import { cn } from '@/lib/utils';
import { spacing } from '@/styles/ui-guide';
import { Container, ContainerProps } from './Container';

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
    /**
     * Spacing variant cho section (padding top/bottom)
     * @default 'md'
     */
    spacing?: keyof typeof spacing.section;

    /**
     * Container size bên trong section
     * @default 'xl'
     */
    containerSize?: ContainerProps['size'];

    /**
     * Có wrap trong container không
     * @default true
     */
    withContainer?: boolean;

    /**
     * Background variant
     */
    variant?: 'default' | 'muted' | 'accent' | 'primary';

    /**
     * HTML tag để render
     * @default 'section'
     */
    as?: 'section' | 'div' | 'article' | 'aside' | 'main';

    children: React.ReactNode;
}

/**
 * Section component - Wrapper cho các section/phần của trang
 * 
 * @example
 * ```tsx
 * <Section spacing="lg" variant="muted">
 *   <h2>Section Title</h2>
 *   <p>Content...</p>
 * </Section>
 * ```
 */
export function Section({
    spacing: spacingSize = 'md',
    containerSize = 'xl',
    withContainer = true,
    variant = 'default',
    as: Component = 'section',
    className,
    children,
    ...props
}: SectionProps) {
    const variantClasses = {
        default: '',
        muted: 'bg-muted',
        accent: 'bg-accent',
        primary: 'bg-primary text-primary-foreground',
    };

    const content = withContainer ? (
        <Container size={containerSize} noPadding>
            {children}
        </Container>
    ) : (
        children
    );

    return (
        <Component
            className={cn(
                spacing.section[spacingSize],
                variantClasses[variant],
                className
            )}
            {...props}
        >
            {content}
        </Component>
    );
}

// Export các preset sections để dùng nhanh
export function HeroSection({ className, ...props }: Omit<SectionProps, 'spacing'>) {
    return <Section spacing="2xl" className={cn('text-center', className)} {...props} />;
}

export function ContentSection({ className, ...props }: Omit<SectionProps, 'spacing'>) {
    return <Section spacing="lg" className={className} {...props} />;
}

export function CompactSection({ className, ...props }: Omit<SectionProps, 'spacing'>) {
    return <Section spacing="sm" className={className} {...props} />;
}
