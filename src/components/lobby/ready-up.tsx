import { View } from "react-native";
import { ActionButton } from "../action-button";
import { DataRow } from "../data-row";
import { NavigationButton } from "../navigation-button";

export function readyUp() {
	return (
        <>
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
		</>
	);
}
