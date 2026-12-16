import { ActionButton } from "@/components/action-button";
import { useState } from "react";
import { Copy } from "../copy";
import { Notice } from "../notice";
import { Panel } from "../panel";
import { ThemedText } from "../themed-text";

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
