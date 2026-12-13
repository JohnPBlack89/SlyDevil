import ViewAccount from "@/components/account/view";
import { Screen } from "@/components/ui/screen";
import { useState } from "react";

export default function AccountViewScreen() {
	const [name, setName] = useState("Johnny");
	const [savedName, setSavedName] = useState("Johnny");
	const [message, setMessage] = useState("");
	return (
		<Screen
			title="Your Account"
			subtitle="The name other players see when you join a room."
		>
			<ViewAccount />
		</Screen>
	);
}
