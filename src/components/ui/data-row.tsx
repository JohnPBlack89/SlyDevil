import { useTheme } from "@/hooks/use-theme";
import { StyleSheet, View } from "react-native";
import { Copy } from "./copy";

export function DataRow({ name, detail }: { name: string; detail: string }) {
	const theme = useTheme();
	return (
		<View style={[ui.dataRow, { borderBottomColor: theme.border }]}>
			<Copy style={ui.rowName}>{name}</Copy>
			<Copy muted>{detail}</Copy>
		</View>
	);
}

export const ui = StyleSheet.create({
	dataRow: {
		flexDirection: "row",
		flexWrap: "wrap",
		gap: 8,
		justifyContent: "space-between",
		paddingVertical: 12,
		borderBottomWidth: StyleSheet.hairlineWidth,
	},

	rowName: { flexGrow: 1, flexBasis: 140 },
});
