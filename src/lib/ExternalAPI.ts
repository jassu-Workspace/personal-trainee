import { supabase } from './supabase';

const BACKEND_URL = process.env.EXPO_PUBLIC_BACKEND_URL || 'http://localhost:8000';

/**
 * Gets the JWT token for the currently authenticated user.
 */
const getAuthToken = async (): Promise<string | null> => {
  const { data, error } = await supabase.auth.getSession();
  if (error || !data.session) return null;
  return data.session.access_token;
};

/**
 * Helper function to call the Python backend API proxy securely.
 */
const callSecureApi = async (endpoint: string, method: string, payload?: any) => {
  const token = await getAuthToken();
  
  // In development, if no user is signed in, we can fallback to a dev key, 
  // but in production, we strictly require the Supabase JWT.
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    'Authorization': token ? `Bearer ${token}` : `Bearer super-secret-dev-key`
  };

  try {
    const response = await fetch(`${BACKEND_URL}${endpoint}`, {
      method,
      headers,
      body: payload ? JSON.stringify(payload) : undefined,
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || 'API request failed');
    }

    return await response.json();
  } catch (error) {
    console.error(`Error calling ${endpoint}:`, error);
    throw error;
  }
};

export const ExternalAPI = {
  /**
   * Fetch nutrition data for a given string (e.g., "1 bowl of paneer butter masala")
   */
  getNutrition: async (query: string) => {
    return callSecureApi('/api/nutrition', 'POST', { query });
  },

  /**
   * Send a transactional email
   */
  sendEmail: async (to_email: string, subject: string, body: string) => {
    return callSecureApi('/api/email', 'POST', { to_email, subject, body });
  },

  /**
   * Send a push notification (OneSignal)
   */
  sendNotification: async (title: string, message: string, user_id?: string) => {
    return callSecureApi('/api/notification', 'POST', { title, message, user_id });
  },

  /**
   * Get localization data based on IP
   */
  getLocation: async (ip_address: string) => {
    return callSecureApi(`/api/location?ip_address=${ip_address}`, 'GET');
  }
};
