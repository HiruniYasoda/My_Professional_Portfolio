// Detect if running locally or on hosted production
export const API_BASE_URL =
    import.meta.env.VITE_API_URL || 'http://localhost:5050/api';

// Helper to get stored Admin JWT token
export const getAuthHeaders = (): Record<string, string> => {
    const token = localStorage.getItem('portfolio_admin_token');
    return {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
};

// Generic API fetch helper with error handling
export async function apiRequest<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<T> {
    const headers = {
        ...getAuthHeaders(),
        ...(options.headers || {}),
    };

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers,
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `Request failed with status ${response.status}`);
    }

    return response.json();
}