import { useTheme } from "@/hooks/use-theme";
import { ContainerStyles } from "@/styles/containers";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Copy } from "./copy";

export function Check({
	label,
	checked,
	onChange,
}: {
	label: string;
	checked: boolean;
	onChange: (value: boolean) => void;
}) {
	const theme = useTheme();
	return (
		<Pressable
			accessibilityRole="checkbox"
			accessibilityLabel={label}
			accessibilityState={{ checked }}
			onPress={() => onChange(!checked)}
			style={ui.checkRow}
		>
			<View
				style={[
					ui.checkbox,
					{
						borderColor: theme.primary,
						backgroundColor: checked ? theme.primary : theme.background,
					},
				]}
			>
				<Text style={{ color: theme.onPrimary }}>{checked ? "✓" : ""}</Text>
			</View>
			<Copy style={ContainerStyles.container}>{label}</Copy>
		</Pressable>
	);
}

export const ui = StyleSheet.create({
	checkRow: {
		minHeight: 44,
		flexDirection: "row",
		alignItems: "center",
		gap: 10,
	},
	checkbox: {
		width: 22,
		height: 22,
		borderWidth: 1,
		borderRadius: 3,
		alignItems: "center",
		justifyContent: "center",
	},
});
