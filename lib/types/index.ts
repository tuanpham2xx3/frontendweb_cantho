/**
 * Common data types for the application
 */

export interface Post {
    id: string;
    title: string;
    content: string;
    excerpt: string;
    author: string; // Tên tác giả (string)
    authorImage?: string; // Avatar tác giả (optional)
    category: string;
    tags: string[];
    image?: string; // Ảnh đại diện bài viết
    publishedAt: string;
    featured: boolean;
}

export interface ApiResponse<T> {
    data: T;
    status: 'success' | 'error';
    message?: string;
}

export interface PaginatedResponse<T> {
    data: T[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}
