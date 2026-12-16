import { ActionButton } from "../action-button";

export function readyUp() {
	return (
		<>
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
