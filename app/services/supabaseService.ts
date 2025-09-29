import { createClient } from '@supabase/supabase-js';

// Supabase configuration
const SUPABASE_URL = 'https://tekpiizwmxbhneqoljar.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRla3BpaXp3bXhiaG5lcW9samFyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTkxMTUxMTQsImV4cCI6MjA3NDY5MTExNH0._Jqe_yiwdi7S6Hy7lF9dcCsBlFPF3WuaWUhmDz4_hXo';

// Create Supabase client
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

/**
 * Sign up a new user with email and password
 * @param email - User's email address
 * @param password - User's password
 * @param fullName - User's full name
 * @returns Promise resolving to the signup result
 */
export const signUp = async (email: string, password: string, fullName: string) => {
  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        }
      }
    });

    if (error) {
      throw error;
    }

    // Create profile if signup was successful
    if (data.user) {
      await createProfile(data.user.id, email, fullName);
    }

    return { data, error: null };
  } catch (error) {
    return { data: null, error };
  }
};

/**
 * Sign in an existing user with email and password
 * @param email - User's email address
 * @param password - User's password
 * @returns Promise resolving to the signin result
 */
export const signIn = async (email: string, password: string) => {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      throw error;
    }

    return { data, error: null };
  } catch (error) {
    return { data: null, error };
  }
};

/**
 * Sign out the current user
 * @returns Promise resolving to the signout result
 */
export const signOut = async () => {
  try {
    const { error } = await supabase.auth.signOut();
    
    if (error) {
      throw error;
    }

    return { error: null };
  } catch (error) {
    return { error };
  }
};

/**
 * Get the current user session
 * @returns Promise resolving to the current session
 */
export const getCurrentUser = async () => {
  try {
    const { data, error } = await supabase.auth.getSession();
    
    if (error) {
      throw error;
    }

    return { data, error: null };
  } catch (error) {
    return { data: null, error };
  }
};

/**
 * Get user profile data
 * @param userId - The user's ID
 * @returns Promise resolving to the user profile
 */
export const getUserProfile = async (userId: string) => {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
    
    if (error) {
      throw error;
    }

    return { data, error: null };
  } catch (error) {
    return { data: null, error };
  }
};

/**
 * Update user profile data
 * @param userId - The user's ID
 * @param updates - The profile updates
 * @returns Promise resolving to the update result
 */
export const updateUserProfile = async (userId: string, updates: any) => {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', userId);
    
    if (error) {
      throw error;
    }

    return { data, error: null };
  } catch (error) {
    return { data: null, error };
  }
};

/**
 * Create a new user profile
 * @param userId - The user's ID
 * @param email - The user's email
 * @param fullName - The user's full name
 * @returns Promise resolving to the create result
 */
export const createProfile = async (userId: string, email: string, fullName: string) => {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .insert([
        {
          id: userId,
          email: email,
          full_name: fullName,
          updated_at: new Date(),
        }
      ]);
    
    if (error) {
      throw error;
    }

    return { data, error: null };
  } catch (error) {
    return { data: null, error };
  }
};