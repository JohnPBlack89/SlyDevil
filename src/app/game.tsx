import { ActionButton } from "@/components/action-button";
import { Copy } from "@/components/copy";
import { NavigationButton } from "@/components/navigation-button";
import { Panel } from "@/components/panel";
import { Screen } from "@/components/screen";
import { ContainerStyles } from "@/styles/containers";
import { useFocusEffect } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { AppState, View } from "react-native";

export default function GameRoomScreen() {
	const [revealed, setRevealed] = useState(false);
	const [target, setTarget] = useState("");
	const [vote, setVote] = useState("");
	const [leaving, setLeaving] = useState(false);
	useFocusEffect(useCallback(() => () => setRevealed(false), []));
	useEffect(() => {
		const subscription = AppState.addEventListener("change", (state) => {
			if (state !== "active") setRevealed(false);
		});
		return () => subscription.remove();
	}, []);
	return (
		<Screen title="Game Room" subtitle={"Game Room"}>
			<Panel>
				<Copy heading>Room discussion / activity</Copy>
				<Copy>Alex: Who did everyone suspect?</Copy>
				<Copy muted>System: Day 2 has started.</Copy>
			</Panel>
			<View style={ContainerStyles.row}>
				<Copy muted style={ContainerStyles.container}>
					Preview session
				</Copy>
				<ActionButton variant="text" onPress={() => setLeaving(true)}>
					Leave game
				</ActionButton>
			</View>
			<NavigationButton href="/game?panel=end" variant="secondary">
				Preview game over
			</NavigationButton>
		</Screen>
	);
}
