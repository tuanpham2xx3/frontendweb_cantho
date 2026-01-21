import React from 'react';
import { cn } from '@/lib/utils';
import { container } from '@/styles/ui-guide';

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
    /**
     * Size variant của container
     * @default 'default'
     */
    size?: keyof typeof container.maxWidth;

    /**
     * Có center container không
     * @default true
     */
    center?: boolean;

    /**
     * Padding variant
     * @default 'default'
     */
    padding?: keyof typeof container.padding | 'none';

    /**
     * Có thêm padding top/bottom không
     */
    noPadding?: boolean;

    children: React.ReactNode;
}

/**
 * Container component - Wrapper chuẩn cho nội dung trang
 * 
 * @example
 * ```tsx
 * <Container size="lg">
 *   <h1>Nội dung</h1>
 * </Container>
 * ```
 */
export function Container({
    size = 'xl',
    center = true,
    padding = 'default',
    noPadding = false,
    className,
    children,
    ...props
}: ContainerProps) {
    return (
        <div
            className={cn(
                container.maxWidth[size],
                center && 'mx-auto',
                !noPadding && padding !== 'none' && container.padding[padding],
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}

// Export các preset containers để dùng nhanh
export function NarrowContainer({ className, ...props }: Omit<ContainerProps, 'size'>) {
    return <Container size="lg" className={className} {...props} />;
}

export function WideContainer({ className, ...props }: Omit<ContainerProps, 'size'>) {
    return <Container size="2xl" className={className} {...props} />;
}

export function FullContainer({ className, ...props }: Omit<ContainerProps, 'size'>) {
    return <Container size="full" className={className} {...props} />;
}
