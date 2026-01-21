/**
 * API Services
 * Auto-switches between mock data (local) and real API (production)
 */

import { config, apiFetch, mockDelay } from './client';
import { Post, ApiResponse, PaginatedResponse } from '@/lib/types';
import {
    mockPosts,
    getPostById as getMockPostById,
} from '@/lib/mock-data';

// ============================================
// POST/BLOG SERVICES
// ============================================

export async function getPosts(params?: {
    page?: number;
    limit?: number;
    category?: string;
    featured?: boolean;
}): Promise<PaginatedResponse<Post>> {
    if (config.isMockMode) {
        await mockDelay();

        let filteredPosts = [...mockPosts];

        // Filter by category
        if (params?.category) {
            filteredPosts = filteredPosts.filter(p => p.category === params.category);
        }

        // Filter by featured
        if (params?.featured !== undefined) {
            filteredPosts = filteredPosts.filter(p => p.featured === params.featured);
        }

        // Simple pagination
        const page = params?.page || 1;
        const limit = params?.limit || 10;
        const startIndex = (page - 1) * limit;
        const endIndex = startIndex + limit;
        const paginatedData = filteredPosts.slice(startIndex, endIndex);

        return {
            data: paginatedData,
            pagination: {
                page,
                limit,
                total: filteredPosts.length,
                totalPages: Math.ceil(filteredPosts.length / limit)
            }
        };
    }

    // Production: call real API
    const queryParams = new URLSearchParams(params as any).toString();
    return apiFetch<PaginatedResponse<Post>>(`/api/posts?${queryParams}`);
}

export async function getPostById(id: string): Promise<ApiResponse<Post>> {
    if (config.isMockMode) {
        await mockDelay();
        const post = getMockPostById(id);

        if (!post) {
            return {
                status: 'error',
                data: null as any,
                message: 'Post not found'
            };
        }

        return {
            status: 'success',
            data: post
        };
    }

    // Production: call real API
    return apiFetch<ApiResponse<Post>>(`/api/posts/${id}`);
}
