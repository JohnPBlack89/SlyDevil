import CreateGame from "@/components/lobby/create-game";
import GameFind from "@/components/lobby/find";
import {
	previewPlayers,
	useRoomPreview,
} from "@/components/lobby/room-preview";
import { NavigationButton } from "@/components/navigation-button";
import { ActionButton } from "@/components/ui/action-button";
import { Copy } from "@/components/ui/copy";
import { DataRow } from "@/components/ui/data-row";
import { Notice } from "@/components/ui/notice";
import { Panel } from "@/components/ui/panel";
import { Screen } from "@/components/ui/screen";
import { ContainerStyles } from "@/styles/containers";
import * as Linking from "expo-linking";
import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Platform, Share, View } from "react-native";

export default function GameLobbyScreen() {
	const { room } = useRoomPreview();
	const { panel } = useLocalSearchParams<{ panel?: string }>();
	const [ready, setReady] = useState(true);
	const [message, setMessage] = useState("");
	// Riley's pending readiness is the illustrative waiting state in the wireframe.
	const allReady =
		ready && previewPlayers.slice(1).every((player) => player.ready);
	async function share(value: string) {
		try {
			if (
				Platform.OS === "web" &&
				typeof navigator !== "undefined" &&
				navigator.clipboard
			) {
				await navigator.clipboard.writeText(value);
				setMessage("Copied to clipboard.");
			} else {
				await Share.share({ message: value });
			}
		} catch {
			setMessage(
				"Could not share. You can select and copy the room code above.",
			);
		}
	}
	return (
		<Screen
			title="Lobby for Room"
			subtitle={
				room.name + (room.host ? " · You are the host" : " · You are a guest")
			}
		>
			panel === "create" ? <CreateGame /> : <GameFind />;
			<Panel>
				<Copy style={ContainerStyles.label}>ROOM CODE</Copy>
				<Copy selectable style={ContainerStyles.code}>
					{room.code}
				</Copy>
				<View style={ContainerStyles.row}>
					<ActionButton variant="text" onPress={() => share(room.code)}>
						{Platform.OS === "web" ? "Copy code" : "Share code"}
					</ActionButton>
					<ActionButton
						variant="text"
						onPress={() =>
							share(
								Linking.createURL("/game-find", {
									queryParams: { code: room.code },
								}),
							)
						}
					>
						{Platform.OS === "web" ? "Copy invite link" : "Share invite link"}
					</ActionButton>
				</View>
				{message ? <Notice>{message}</Notice> : null}
			</Panel>
			<View style={ContainerStyles.row}>
				<Copy heading style={ContainerStyles.container}>
					Players 5 / {room.maxPlayers}
				</Copy>
				<Copy muted>Standard</Copy>
			</View>
			<View>
				{previewPlayers.map((player, index) => (
					<DataRow
						key={player.name}
						name={
							index === 0
								? player.name + (room.host ? " (you / host)" : " (host)")
								: index === 4 && !room.host
									? player.name + " (you)"
									: player.name
						}
						detail={
							(index === (room.host ? 0 : 4) ? ready : player.ready)
								? "Ready"
								: "Not ready"
						}
					/>
				))}
			</View>
			<Notice>Waiting for Riley to get ready…</Notice>
			<ActionButton
				variant="secondary"
				accessibilityState={{ selected: ready }}
				onPress={() => setReady(!ready)}
			>
				{ready ? "✓ You are ready" : "Mark yourself ready"}
			</ActionButton>
			{room.host ? (
				<NavigationButton href="/game?panel=start" disabled={!allReady}>
					Start game
				</NavigationButton>
			) : (
				<ActionButton disabled>Waiting for host</ActionButton>
			)}
			<View style={ContainerStyles.row}>
				{room.host && (
					<NavigationButton
						href={{ pathname: "/game", params: { edit: "true" } }}
						variant="text"
						style={ContainerStyles.split}
					>
						Room settings
					</NavigationButton>
				)}
				<NavigationButton href="/" variant="text" style={ContainerStyles.split}>
					Leave room
				</NavigationButton>
			</View>
			<Panel>
				<Copy heading>Sample lobby</Copy>
				<Notice>
					These players illustrate the waiting state. Live readiness and
					multiplayer are not connected yet.
				</Notice>
				<NavigationButton href="/game" variant="secondary">
					Preview game screen
				</NavigationButton>
			</Panel>
		</Screen>
	);
}
