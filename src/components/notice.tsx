import { useTheme } from "@/hooks/use-theme";
import { ContainerStyles } from "@/styles/containers";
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
			style={[
				ContainerStyles.copy,
				ContainerStyles.small,
				{ color: error ? theme.error : theme.muted },
			]}
		>
			{children}
		</Text>
	);
}
