import { StyleSheet } from "react-native";
import { Spacing } from "./spacing";

export const LinkButton = StyleSheet.create({
	primary: {
		flexDirection: "row",
		paddingHorizontal: Spacing.four,
		paddingVertical: Spacing.two,
		borderRadius: Spacing.five,
		justifyContent: "center",
		gap: Spacing.one,
		alignItems: "center",
	},
	pressed: {
		opacity: 0.7,
	},
});
