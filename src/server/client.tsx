import { useEffect, useState } from "react";
import { Text } from "react-native";
import { supabase } from "./supabase";

export default function SessionStatus() {
	const [signedIn, setSignedIn] = useState<boolean | null>(null);

	useEffect(() => {
		const { data } = supabase.auth.onAuthStateChange((_event, session) => {
			setSignedIn(session !== null);
		});

		return () => data.subscription.unsubscribe();
	}, []);

	if (signedIn === null) return <Text>Checking session...</Text>;
	return <Text>{signedIn ? "Signed in" : "Signed out"}</Text>;
}
