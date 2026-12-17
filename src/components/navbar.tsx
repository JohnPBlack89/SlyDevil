import { ContainerStyles } from "@/styles/containers";
import { Copy } from "./copy";

export default function Navbar({
	title,
	subtitle,
}: {
	title: string;
	subtitle: string;
}) {
	return (
		<>
			<Copy style={ContainerStyles.brand}>SLY DEVIL</Copy>
		</>
	);
}
