import { useTheme } from "@/hooks/use-theme";
import {
	Pressable,
	StyleSheet,
	Text,
	type PressableProps,
	type StyleProp,
	type TextStyle,
} from "react-native";

export type ActionButtonProps = Omit<PressableProps, "children"> & {
	children: string;
	variant?: "primary" | "secondary" | "text";
	textStyle?: StyleProp<TextStyle>;
};

export function ActionButton({
	children,
	variant = "primary",
	disabled,
	style,
	textStyle,
	accessibilityState,
	...props
}: ActionButtonProps) {
	const theme = useTheme();
	return (
		<Pressable
			{...props}
			accessibilityRole={props.accessibilityRole ?? "button"}
			accessibilityState={{ ...accessibilityState, disabled: !!disabled }}
			disabled={disabled}
			style={(state) => [
				ui.button,
				{
					backgroundColor:
						variant === "primary"
							? theme.primary
							: variant === "secondary"
								? theme.background
								: "transparent",
					borderColor: variant === "text" ? "transparent" : theme.primary,
				},
				variant === "text" && ui.textButton,
				state.pressed && { opacity: 0.7 },
				typeof style === "function" ? style(state) : style,
				disabled && { opacity: 0.4 },
			]}
		>
			<Text
				style={[
					ui.buttonLabel,
					{ color: variant === "primary" ? theme.onPrimary : theme.text },
					textStyle,
				]}
			>
				{children}
			</Text>
		</Pressable>
	);
}

export const ui = StyleSheet.create({
	button: {
		minHeight: 50,
		borderWidth: 1,
		borderRadius: 6,
		paddingVertical: 12,
		paddingHorizontal: 16,
		justifyContent: "center",
		alignItems: "center",
	},
	buttonLabel: {
		fontSize: 15,
		lineHeight: 23,
		fontWeight: "600",
		textAlign: "center",
	},
	textButton: { paddingHorizontal: 4, paddingVertical: 8, minHeight: 44 },
});
