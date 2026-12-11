import { Collapsible } from "@/components/collapsible";
import { ExternalLink } from "@/components/external-link";
import { JoinRoomForm } from "@/components/lobby/join-room-form";
import { NavigationButton } from "@/components/navigation-button";
import { Copy, Panel, Screen, ui } from "@/components/screen-ui";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Colors } from "@/styles/coloring";
import { LinkButton } from "@/styles/linkButton";
import { SymbolView } from "expo-symbols";
import { Pressable, View } from "react-native";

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
			<NavigationButton href="/explore">Let's go exploring!</NavigationButton>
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
			<Collapsible title="Light and dark mode components">
				<ThemedText type="small">
					This template has light and dark mode support. The{" "}
					<ThemedText type="code">useColorScheme()</ThemedText> hook lets you
					inspect what the user&apos;s current color scheme is, and so you can
					adjust UI colors accordingly.
				</ThemedText>
				<ExternalLink href="https://docs.expo.dev/develop/user-interface/color-themes/">
					<ThemedText type="linkPrimary">Learn more</ThemedText>
				</ExternalLink>
			</Collapsible>
			<ExternalLink href="https://docs.expo.dev" asChild>
				<Pressable style={({ pressed }) => pressed && LinkButton.pressed}>
					<ThemedView type="backgroundElement" style={LinkButton.primary}>
						<ThemedText type="link">Expo documentation</ThemedText>
						<SymbolView
							tintColor={Colors.dark.text}
							name={{
								ios: "arrow.up.right.square",
								android: "link",
								web: "link",
							}}
							size={12}
						/>
					</ThemedView>
				</Pressable>
			</ExternalLink>
		</Screen>
	);
}
