import { useTheme } from "@/hooks/use-theme";
import { ContainerStyles } from "@/styles/containers";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Copy } from "./copy";

export function Options({
	label,
	options,
	value,
	onChange,
}: {
	label: string;
	options: string[];
	value: string;
	onChange: (value: string) => void;
}) {
	const theme = useTheme();
	return (
		<View style={ContainerStyles.field}>
			<Copy style={ContainerStyles.label}>{label}</Copy>
			<View
				accessibilityRole="radiogroup"
				accessibilityLabel={label}
				style={ui.row}
			>
				{options.map((option) => (
					<Pressable
						key={option}
						accessibilityRole="radio"
						accessibilityState={{ checked: value === option }}
						onPress={() => onChange(option)}
						style={[
							ui.option,
							{
								backgroundColor:
									value === option ? theme.primary : theme.background,
								borderColor: theme.border,
							},
						]}
					>
						<Text
							style={[
								ContainerStyles.copy,
								{ color: value === option ? theme.onPrimary : theme.text },
							]}
						>
							{option}
						</Text>
					</Pressable>
				))}
			</View>
		</View>
	);
}

export const ui = StyleSheet.create({
	row: {
		flexDirection: "row",
		flexWrap: "wrap",
		alignItems: "center",
		gap: 12,
	},
	option: {
		borderWidth: 1,
		borderRadius: 6,
		paddingVertical: 10,
		paddingHorizontal: 14,
		minHeight: 46,
	},
});
