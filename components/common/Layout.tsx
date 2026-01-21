/**
 * Grid Component - Responsive grid layout với design system
 */
import React from 'react';
import { cn } from '@/lib/utils';
import { spacing, patterns } from '@/styles/ui-guide';

export interface GridProps extends React.HTMLAttributes<HTMLDivElement> {
    /**
     * Số cột trong grid
     * @default 3
     */
    cols?: 2 | 3 | 4 | 'auto';

    /**
     * Gap size giữa các items
     * @default 'md'
     */
    gap?: keyof typeof spacing.grid;

    children: React.ReactNode;
}

/**
 * Grid component - Responsive grid layout
 * 
 * @example
 * ```tsx
 * <Grid cols={3} gap="lg">
 *   <Card>Item 1</Card>
 *   <Card>Item 2</Card>
 *   <Card>Item 3</Card>
 * </Grid>
 * ```
 */
export function Grid({ cols = 3, gap = 'md', className, children, ...props }: GridProps) {
    const colsClass = cols === 'auto'
        ? patterns.grid.auto
        : patterns.grid[`cols${cols}` as keyof typeof patterns.grid];

    return (
        <div
            className={cn(colsClass, spacing.grid[gap], className)}
            {...props}
        >
            {children}
        </div>
    );
}

// ==================== STACK ====================

export interface StackProps extends React.HTMLAttributes<HTMLDivElement> {
    /**
     * Direction của stack
     * @default 'vertical'
     */
    direction?: 'vertical' | 'horizontal';

    /**
     * Spacing giữa các items
     * @default 'md'
     */
    spacing?: 'xs' | 'sm' | 'md' | 'lg';

    /**
     * Alignment
     */
    align?: 'start' | 'center' | 'end' | 'stretch';

    /**
     * Justify content
     */
    justify?: 'start' | 'center' | 'end' | 'between' | 'around';

    children: React.ReactNode;
}

/**
 * Stack component - Flex layout với spacing
 * 
 * @example
 * ```tsx
 * <Stack direction="horizontal" spacing="sm" align="center">
 *   <Button>Action 1</Button>
 *   <Button>Action 2</Button>
 * </Stack>
 * ```
 */
export function Stack({
    direction = 'vertical',
    spacing: spacingSize = 'md',
    align = 'stretch',
    justify,
    className,
    children,
    ...props
}: StackProps) {
    const spacingClass = direction === 'horizontal'
        ? spacing.stack.horizontal[spacingSize]
        : spacing.stack.vertical[spacingSize];

    const alignClass = {
        start: 'items-start',
        center: 'items-center',
        end: 'items-end',
        stretch: 'items-stretch',
    }[align];

    const justifyClass = justify ? {
        start: 'justify-start',
        center: 'justify-center',
        end: 'justify-end',
        between: 'justify-between',
        around: 'justify-around',
    }[justify] : '';

    return (
        <div
            className={cn(
                'flex',
                direction === 'horizontal' ? 'flex-row' : 'flex-col',
                spacingClass,
                alignClass,
                justifyClass,
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}

// Preset Stack components
export function VStack(props: Omit<StackProps, 'direction'>) {
    return <Stack direction="vertical" {...props} />;
}

export function HStack(props: Omit<StackProps, 'direction'>) {
    return <Stack direction="horizontal" {...props} />;
}
