import { Copy } from "@/components/copy";
import { NavigationButton } from "@/components/navigation-button";
import { Panel } from "@/components/panel";
import { Screen } from "@/components/screen";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { ContainerStyles } from "@/styles/containers";
import { View } from "react-native";

export default function HomeScreen() {
	return (
		<Screen title="Home Page" subtitle="Trust is a dangerous game">
			<Copy muted>Trust is a dangerous game</Copy>
			<View style={ContainerStyles.row}>
				<NavigationButton
					href="/lobby?panel=signup"
					variant="secondary"
					style={ContainerStyles.split}
				>
					Create a room
				</NavigationButton>
				<NavigationButton
					href="/lobby?panel=find"
					variant="secondary"
					style={ContainerStyles.split}
				>
					Find a room
				</NavigationButton>
				<NavigationButton
					href="/"
					variant="secondary"
					style={ContainerStyles.split}
				>
					Home
				</NavigationButton>
			</View>
			<ThemedText>Lobby</ThemedText>
			<ThemedView style={ContainerStyles.row}>
				<NavigationButton
					href="/lobby?panel=create"
					variant="primary"
					style={ContainerStyles.split}
				>
					Create Room
				</NavigationButton>
				<NavigationButton
					href="/lobby?panel=find"
					variant="secondary"
					style={ContainerStyles.split}
				>
					Find Room
				</NavigationButton>
			</ThemedView>
			<ThemedText>Account</ThemedText>
			<ThemedView style={ContainerStyles.row}>
				<NavigationButton
					href="/account?panel=login"
					variant="secondary"
					style={ContainerStyles.split}
				>
					Log In
				</NavigationButton>
				<NavigationButton
					href="/account?panel=signup"
					variant="secondary"
					style={ContainerStyles.split}
				>
					Sign Up
				</NavigationButton>
			</ThemedView>
			<ThemedText>Game</ThemedText>
			<ThemedView style={ContainerStyles.row}>
				<NavigationButton
					href="/game"
					variant="secondary"
					style={ContainerStyles.split}
				>
					Game
				</NavigationButton>
			</ThemedView>
			<Panel>
				<Copy heading>How to play</Copy>
				<Copy>
					1. Invite friends{"\n"}2. Lie, manipulate, connive {"\n"}3. Win
				</Copy>
			</Panel>
		</Screen>
	);
}
