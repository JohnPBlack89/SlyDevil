import { ActionButton } from "../action-button";
import { Copy } from "../copy";
import { NavigationButton } from "../navigation-button";
import { Panel } from "../panel";

export default function leaveGame() {
	{
		<Panel>
			<Copy heading>Leave this game?</Copy>
			<Copy>You can return to the sample lobby.</Copy>
			<NavigationButton href="/" variant="secondary" replace>
				Leave game
			</NavigationButton>
			<ActionButton variant="text" onPress={() => {}}>
				Keep playing
			</ActionButton>
		</Panel>;
	}
}
