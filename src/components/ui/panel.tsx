import { useTheme } from "@/hooks/use-theme";
import { StyleSheet, View, type ViewProps } from "react-native";

export function Panel({ style, ...props }: ViewProps) {
	const theme = useTheme();
	return (
		<View
			{...props}
			style={[
				ui.panel,
				{ backgroundColor: theme.inset, borderColor: theme.border },
				style,
			]}
		/>
	);
}

export const ui = StyleSheet.create({
	panel: { borderWidth: 1, borderRadius: 8, padding: 18, gap: 12 },
	heading: { fontSize: 19, lineHeight: 27, fontWeight: "700" },
});
