import { ActionButton } from "@/components/ui/action-button";
import { useState } from "react";
import { ThemedText } from "../themed-text";
import { Copy } from "../ui/copy";
import { Notice } from "../ui/notice";
import { Panel } from "../ui/panel";

export default function EditAccount() {
	const [name, setName] = useState("Johnny");
	const [message, setMessage] = useState("");
	const [savedName, setSavedName] = useState("Johnny");
	return (
		<>
			<ThemedText>Edit Your Account</ThemedText>
			<Panel>
				<Copy heading>Edit Sample Name</Copy>
				<Copy muted>Edit Sample player · Account preview</Copy>
			</Panel>
			<ActionButton
				onPress={() => {
					if (!name.trim()) {
						setMessage("Enter a display name.");
						return;
					}
					setSavedName(name.trim());
					setMessage(
						"Preview updated for this screen only. No account data was saved.",
					);
				}}
			>
				Save display name
			</ActionButton>
			{message ? <Notice error={!name.trim()}>{message}</Notice> : null}
		</>
	);
}
