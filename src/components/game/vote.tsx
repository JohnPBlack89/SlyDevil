import { useTheme } from "@/hooks/use-theme";
import { ContainerStyles } from "@/styles/containers";
import { Pressable, StyleSheet, View } from "react-native";
import { Copy } from "../ui/copy";

export function VoteChoices({
	options,
	value,
	onChange,
	disabled,
}: {
	options: string[];
	value: string;
	onChange: (value: string) => void;
	disabled: boolean;
}) {
	const theme = useTheme();
	return (
		<View
			style={ContainerStyles.field}
			accessibilityRole="radiogroup"
			accessibilityLabel="Choose a player to vote for"
		>
			<Copy heading>Choose a player to vote for</Copy>
			{options.map((name) => (
				<Pressable
					key={name}
					accessibilityRole="radio"
					accessibilityLabel={`${name}, alive`}
					accessibilityState={{ checked: value === name, disabled }}
					disabled={disabled}
					onPress={() => onChange(name)}
					style={[
						ui.voteRow,
						{
							borderColor: value === name ? theme.primary : theme.border,
							backgroundColor: value === name ? theme.inset : theme.background,
						},
					]}
				>
					<Copy>{value === name ? "◉" : "○"}</Copy>
					<Copy style={ContainerStyles.container}>{name}</Copy>
					<Copy muted>Alive</Copy>
				</Pressable>
			))}
		</View>
	);
}

export const ui = StyleSheet.create({
	voteRow: {
		flexDirection: "row",
		gap: 12,
		padding: 12,
		minHeight: 50,
		borderWidth: 1,
		borderRadius: 6,
		alignItems: "center",
	},
});
