import { ContainerStyles } from "@/styles/containers";
import { View } from "react-native";
import { NavigationButton } from "../navigation-button";

export default function Navbar() {
	return (
		<>
			<View style={ContainerStyles.row}>
				<NavigationButton
					href="/lobby?panel=signup"
					variant="secondary"
					style={ContainerStyles.split}
				>
					Create a room
				</NavigationButton>
				<NavigationButton
					href="/lobby?panel=find"
					variant="secondary"
					style={ContainerStyles.split}
				>
					Find a room
				</NavigationButton>
				<NavigationButton
					href="/"
					variant="secondary"
					style={ContainerStyles.split}
				>
					Home
				</NavigationButton>
			</View>
		</>
	);
}
