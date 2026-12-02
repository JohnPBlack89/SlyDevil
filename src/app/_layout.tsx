import { useColorScheme } from "@/hooks/use-color-scheme";
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { AnimatedSplashOverlay } from "@/components/animated-icon";
import { RoomPreviewProvider } from "@/components/lobby/room-preview";
import { useTheme } from "@/hooks/use-theme";
import { NavigationThemes } from "@/styles/coloring";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
	const colorScheme = useColorScheme();
	const theme = useTheme();
	const navigationTheme =
		NavigationThemes[colorScheme === "dark" ? "dark" : "light"];

	const baseTheme = colorScheme === "dark" ? DarkTheme : DefaultTheme;
	return (
		<SafeAreaProvider style={{ flex: 1, backgroundColor: theme.background }}>
			<ThemeProvider value={navigationTheme}>
				<AnimatedSplashOverlay />
				<RoomPreviewProvider>
					<Stack
						initialRouteName="index"
						screenOptions={{
							headerShown: false,
							contentStyle: { backgroundColor: theme.background },
						}}
					/>
				</RoomPreviewProvider>
			</ThemeProvider>
		</SafeAreaProvider>
	);
}
