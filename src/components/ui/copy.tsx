import { useTheme } from "@/hooks/use-theme";
import { ContainerStyles } from "@/styles/containers";
import { Text, type TextProps } from "react-native";

export function Copy({
	muted,
	heading,
	style,
	...props
}: TextProps & { muted?: boolean; heading?: boolean }) {
	const theme = useTheme();
	return (
		<Text
			{...props}
			accessibilityRole={heading ? "header" : props.accessibilityRole}
			style={[
				ContainerStyles.copy,
				{ color: muted ? theme.muted : theme.text },
				heading && ContainerStyles.heading,
				style,
			]}
		/>
	);
}
