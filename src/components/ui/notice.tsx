import { useTheme } from "@/hooks/use-theme";
import { Text } from "react-native";

export function Notice({
	children,
	error = false,
}: {
	children: string;
	error?: boolean;
}) {
	const theme = useTheme();
	return (
		<Text
			accessibilityRole={error ? "alert" : undefined}
			accessibilityLiveRegion="polite"
			style={[ui.copy, ui.small, { color: error ? theme.error : theme.muted }]}
		>
			{children}
		</Text>
	);
}
