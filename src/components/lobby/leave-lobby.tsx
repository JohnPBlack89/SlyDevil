import { ContainerStyles } from "@/styles/containers";
import { NavigationButton } from "../navigation-button";

export function JoinRoomForm() {
	return (
		<>
			<NavigationButton href="/" variant="text" style={ContainerStyles.split}>
				Leave room
			</NavigationButton>
			;
		</>
	);
}
