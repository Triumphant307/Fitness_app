import "react-native-url-polyfill/auto";
import { createClient } from "@supabase/supabase-js";
import Constants from "expo-constants";

const extra = Constants.expoConfig?.extra || {};

const supabaseUrl = extra.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = extra.EXPO_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error("Missing Supabase environment variables in app.json.");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Workout = {
  id: string;
  user_id: string;
  workout_type: string;
  workout_name: string;
  duration: number;
  completed_at: string;
  created_at: string;
};
