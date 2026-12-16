import { Copy } from "@/components/copy";
import { useRoomPreview } from "@/components/lobby/room-preview";
import { NavigationButton } from "@/components/navigation-button";
import { Panel } from "@/components/panel";
import { Screen } from "@/components/screen";

export default function GameLobbyScreen() {
	const { room } = useRoomPreview();

	return (
		<Screen
			title="Lobby for Room"
			subtitle={
				room.name + (room.host ? " · You are the host" : " · You are a guest")
			}
		>
			<Panel>
				<Copy heading>Sample lobby</Copy>
				<NavigationButton href="/game" variant="secondary">
					Preview game screen
				</NavigationButton>
			</Panel>
		</Screen>
	);
}
