import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// 環境変数が未設定の場合は null を返し、アプリは localStorage モードで動作する
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase: SupabaseClient | null =
  url && key ? createClient(url, key) : null;

export const isSupabaseConfigured = supabase !== null;
