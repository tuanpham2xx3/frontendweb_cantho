/**
 * API Client Configuration
 * Automatically switches between mock data and real API based on environment
 */

const isMockMode = process.env.NEXT_PUBLIC_DATA_MODE === 'mock';
const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
const apiKey = process.env.NEXT_PUBLIC_API_KEY;
const isDebug = process.env.NEXT_PUBLIC_DEBUG === 'true';

export const config = {
    isMockMode,
    apiUrl,
    apiKey,
    isDebug
};

/**
 * Generic fetch wrapper with error handling
 */
export async function apiFetch<T>(
    endpoint: string,
    options?: RequestInit
): Promise<T> {
    if (isDebug) {
        console.log(`[API] ${options?.method || 'GET'} ${endpoint}`);
    }

    const url = `${apiUrl}${endpoint}`;
    const headers: HeadersInit = {
        'Content-Type': 'application/json',
        ...(apiKey && { 'Authorization': `Bearer ${apiKey}` }),
        ...options?.headers,
    };

    try {
        const response = await fetch(url, {
            ...options,
            headers,
        });

        if (!response.ok) {
            throw new Error(`API Error: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();

        if (isDebug) {
            console.log('[API] Response:', data);
        }

        return data;
    } catch (error) {
        console.error('[API] Fetch error:', error);
        throw error;
    }
}

/**
 * Helper to create delay for simulating network requests in mock mode
 */
export function mockDelay(ms: number = 500): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
}
