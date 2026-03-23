import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

declare const process: { env: Record<string, string | undefined> };

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL ?? '';
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

export type Database = {
  public: {
    Tables: {
      products: {
        Row: {
          id: string;
          created_at: string;
          name: string;
          description: string;
          price: number;
          quantity: number;
          category: string;
          image_url: string | null;
          user_id: string;
        };
        Insert: {
          id?: string;
          created_at?: string;
          name: string;
          description: string;
          price: number;
          quantity: number;
          category: string;
          image_url?: string | null;
          user_id: string;
        };
        Update: {
          id?: string;
          created_at?: string;
          name?: string;
          description?: string;
          price?: number;
          quantity?: number;
          category?: string;
          image_url?: string | null;
          user_id?: string;
        };
      };
      animals: {
        Row: {
          id: string;
          created_at: string;
          name: string;
          species: string;
          breed: string;
          age: number;
          health_status: string;
          image_url: string | null;
          notes: string;
          user_id: string;
        };
        Insert: {
          id?: string;
          created_at?: string;
          name: string;
          species: string;
          breed: string;
          age: number;
          health_status: string;
          image_url?: string | null;
          notes?: string;
          user_id: string;
        };
        Update: {
          id?: string;
          created_at?: string;
          name?: string;
          species?: string;
          breed?: string;
          age?: number;
          health_status?: string;
          image_url?: string | null;
          notes?: string;
          user_id?: string;
        };
      };
      sales: {
        Row: {
          id: string;
          created_at: string;
          product_id: string;
          quantity: number;
          total_price: number;
          buyer_name: string;
          user_id: string;
        };
        Insert: {
          id?: string;
          created_at?: string;
          product_id: string;
          quantity: number;
          total_price: number;
          buyer_name: string;
          user_id: string;
        };
        Update: {
          id?: string;
          created_at?: string;
          product_id?: string;
          quantity?: number;
          total_price?: number;
          buyer_name?: string;
          user_id?: string;
        };
      };
    };
  };
};