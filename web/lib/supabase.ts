import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase: SupabaseClient | null =
  supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;

export type Product = {
  id: string;
  title: string;
  price: number | null;
  link: string | null;
  description: string | null;
  image_url: string | null;
  sort_order: number;
  created_at: string;
};

export type ExpertLibraryItem = {
  id: string;
  title: string;
  description: string | null;
  type: 'tool' | 'prompt';
  link: string | null;
  sort_order: number;
  created_at: string;
};

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  subject: string | null;
  message: string;
  created_at: string;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
  sort_order: number;
};
