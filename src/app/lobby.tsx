import { Copy } from "@/components/copy";
import { NavigationButton } from "@/components/navigation-button";
import { Panel } from "@/components/panel";
import { Screen } from "@/components/screen";

export default function GameLobbyScreen() {
	return (
		<Screen title="Lobby for Room" subtitle={"Lobby screen"}>
			<Panel>
				<Copy heading>Sample lobby</Copy>
				<NavigationButton href="/game" variant="secondary">
					Preview game screen
				</NavigationButton>
			</Panel>
		</Screen>
	);
}
