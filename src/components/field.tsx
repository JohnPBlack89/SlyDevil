import { useTheme } from "@/hooks/use-theme";
import { ContainerStyles } from "@/styles/containers";
import { useId, useState } from "react";
import { TextInput, View, type TextInputProps } from "react-native";
import { ActionButton } from "./action-button";
import { Copy } from "./copy";

export function Field({
	label,
	hint,
	secureTextEntry,
	style,
	...props
}: TextInputProps & { label: string; hint?: string }) {
	const theme = useTheme();
	const id = useId();
	const [visible, setVisible] = useState(false);
	const [focused, setFocused] = useState(false);
	return (
		<View style={ContainerStyles.field}>
			<Copy nativeID={`${id}-label`} style={ContainerStyles.label}>
				{label}
			</Copy>
			<View
				style={[
					ContainerStyles.inputRow,
					{
						borderColor: focused ? theme.primary : theme.border,
						backgroundColor: theme.background,
					},
					focused && { borderWidth: 2 },
				]}
			>
				<TextInput
					{...props}
					accessibilityLabel={label}
					accessibilityLabelledBy={`${id}-label`}
					secureTextEntry={secureTextEntry && !visible}
					placeholderTextColor={theme.muted}
					selectionColor={theme.muted}
					underlineColorAndroid="transparent"
					onFocus={(event) => {
						setFocused(true);
						props.onFocus?.(event);
					}}
					onBlur={(event) => {
						setFocused(false);
						props.onBlur?.(event);
					}}
					style={[ContainerStyles.input, { color: theme.text }, style]}
				/>
				{secureTextEntry && (
					<ActionButton
						variant="text"
						accessibilityLabel={
							visible
								? `Hide ${label.toLowerCase()}`
								: `Show ${label.toLowerCase()}`
						}
						onPress={() => setVisible(!visible)}
					>
						{visible ? "Hide" : "Show"}
					</ActionButton>
				)}
			</View>
			{hint && (
				<Copy muted style={ContainerStyles.small}>
					{hint}
				</Copy>
			)}
		</View>
	);
}
