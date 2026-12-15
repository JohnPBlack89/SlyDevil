import { NavigationButton } from "@/components/navigation-button";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Copy } from "@/components/ui/copy";
import { Panel } from "@/components/ui/panel";
import { Screen } from "@/components/ui/screen";
import { ContainerStyles } from "@/styles/containers";
import Board from "./tictactoe";

export default function HomeScreen() {
	return (
		<Screen title="Home Page" subtitle="Trust is a dangerous game">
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
			<Board />
			<Panel>
				<Copy heading>How to play</Copy>
				<Copy>
					1. Invite friends{"\n"}2. Lie, manipulate, connive {"\n"}3. Win
				</Copy>
			</Panel>
		</Screen>
	);
}
