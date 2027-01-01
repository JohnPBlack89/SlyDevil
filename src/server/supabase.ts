import "react-native-url-polyfill/auto";
import "expo-sqlite/localStorage/install";
import { createClient } from "@supabase/supabase-js";
import { Platform } from "react-native";

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabaseKey) {
	throw new Error(
		"Set EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY in .env.",
	);
}

export const supabase = createClient(supabaseUrl, supabaseKey, {
	auth: {
		storage: Platform.OS === "web" ? undefined : globalThis.localStorage,
		persistSession: true,
		autoRefreshToken: true,
		detectSessionInUrl: Platform.OS === "web",
	},
});
