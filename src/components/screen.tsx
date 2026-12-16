import { useTheme } from "@/hooks/use-theme";
import { ContainerStyles } from "@/styles/containers";
import { type ReactNode } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Copy } from "./copy";

export function Screen({
	title,
	subtitle,
	children,
}: {
	title: string;
	subtitle: string;
	children: ReactNode;
}) {
	const theme = useTheme();
	const insets = useSafeAreaInsets();
	return (
		<KeyboardAvoidingView
			style={[ContainerStyles.container, { backgroundColor: theme.background }]}
			behavior={Platform.OS === "ios" ? "padding" : undefined}
		>
			<ScrollView
				keyboardShouldPersistTaps="handled"
				contentContainerStyle={[
					ContainerStyles.scroll,
					{
						paddingTop: insets.top + 24,
						paddingBottom: insets.bottom + 32,
						paddingLeft: insets.left + 16,
						paddingRight: insets.right + 16,
					},
				]}
			>
				<View
					style={[
						ContainerStyles.sheet,
						{ backgroundColor: theme.background, borderColor: theme.border },
					]}
				>
					<View style={ContainerStyles.header}>
						<Copy style={ContainerStyles.brand}>SLY DEVIL</Copy>
						<Copy heading style={ContainerStyles.title}>
							{title}
						</Copy>
						<Copy muted>{subtitle}</Copy>
					</View>
					<View style={ContainerStyles.body}>{children}</View>
				</View>
			</ScrollView>
		</KeyboardAvoidingView>
	);
}
