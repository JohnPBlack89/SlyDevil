import { JoinRoomForm } from "@/components/lobby/join-room-form";
import { NavigationButton } from "@/components/navigation-button";
import { Copy, Panel, Screen, ui } from "@/components/screen-ui";
import { View } from "react-native";

export default function HomeScreen() {
	return (
		<Screen
			title="Home Page"
			subtitle="A game of secrets, suspicion, and survival."
		>
			<Panel>
				<Copy heading>Trust is a dangerous game</Copy>
				<Copy>
					Gather your friends. Find the Devils.{"\n"}Keep your own identity
					secret.
				</Copy>
			</Panel>
			<NavigationButton href="/lobby?panel=create">
				Create a room →
			</NavigationButton>
			<JoinRoomForm />
			<View style={ui.row}>
				<NavigationButton
					href="/account?panel=login"
					variant="secondary"
					style={ui.split}
				>
					Log in
				</NavigationButton>
				<NavigationButton
					href="/account?panel=create"
					variant="secondary"
					style={ui.split}
				>
					Create account
				</NavigationButton>
			</View>
			<Panel>
				<Copy heading>How to play</Copy>
				<Copy>
					1. Invite friends{"\n"}2. Lie, manipulate, connive {"\n"}3. Win
				</Copy>
			</Panel>
			<NavigationButton href="/lobby?panel=find" variant="secondary">
				Find Room
			</NavigationButton>
		</Screen>
	);
}
