/**
 * Typography Components - Wrapper components cho typography với design system
 */
import React from 'react';
import { cn } from '@/lib/utils';
import { typography } from '@/styles/ui-guide';

// ==================== HEADINGS ====================

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
    as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
    children: React.ReactNode;
}

export function Heading({ as = 'h2', className, children, ...props }: HeadingProps) {
    const Component = as;
    const headingClass = typography.heading[as];

    return (
        <Component className={cn(headingClass, className)} {...props}>
            {children}
        </Component>
    );
}

// Preset heading components
export function H1({ className, ...props }: Omit<HeadingProps, 'as'>) {
    return <Heading as="h1" className={className} {...props} />;
}

export function H2({ className, ...props }: Omit<HeadingProps, 'as'>) {
    return <Heading as="h2" className={className} {...props} />;
}

export function H3({ className, ...props }: Omit<HeadingProps, 'as'>) {
    return <Heading as="h3" className={className} {...props} />;
}

export function H4({ className, ...props }: Omit<HeadingProps, 'as'>) {
    return <Heading as="h4" className={className} {...props} />;
}

// ==================== DISPLAY TEXT ====================

export interface DisplayProps extends React.HTMLAttributes<HTMLHeadingElement> {
    size?: 'xl' | 'lg' | 'md';
    as?: 'h1' | 'h2' | 'h3';
    children: React.ReactNode;
}

export function Display({ size = 'lg', as = 'h1', className, children, ...props }: DisplayProps) {
    const Component = as;

    return (
        <Component className={cn(typography.display[size], className)} {...props}>
            {children}
        </Component>
    );
}

// ==================== BODY TEXT ====================

export interface TextProps extends React.HTMLAttributes<HTMLParagraphElement> {
    size?: 'lg' | 'base' | 'sm' | 'xs';
    variant?: 'default' | 'muted' | 'subtle' | 'emphasis';
    as?: 'p' | 'span' | 'div';
    children: React.ReactNode;
}

export function Text({
    size = 'base',
    variant = 'default',
    as = 'p',
    className,
    children,
    ...props
}: TextProps) {
    const Component = as;

    const variantClass = {
        default: '',
        muted: typography.style.muted,
        subtle: typography.style.subtle,
        emphasis: typography.style.emphasis,
    }[variant];

    return (
        <Component className={cn(typography.body[size], variantClass, className)} {...props}>
            {children}
        </Component>
    );
}

// Preset text components
export function Lead({ className, ...props }: Omit<TextProps, 'size'>) {
    return <Text className={cn(typography.style.lead, className)} {...props} />;
}

export function Muted({ className, children, ...props }: Omit<TextProps, 'variant'>) {
    return <Text variant="muted" className={className} {...props}>{children}</Text>;
}

export function Small({ className, ...props }: Omit<TextProps, 'size'>) {
    return <Text as="span" className={cn(typography.style.small, className)} {...props} />;
}

export function Large({ className, ...props }: Omit<TextProps, 'size'>) {
    return <Text className={cn(typography.style.large, className)} {...props} />;
}
