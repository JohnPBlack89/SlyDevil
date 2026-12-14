import { useState } from "react";
import { ThemedText } from "../themed-text";
import { Copy } from "../ui/copy";
import { Field } from "../ui/field";
import { Panel } from "../ui/panel";

export default function ViewAccount() {
	const [name, setName] = useState("Johnny");
	const [message, setMessage] = useState("");
	return (
		<>
			<ThemedText>View Account Page</ThemedText>
			<Panel>
				<Copy heading>Sample Name</Copy>
				<Copy muted>Sample player · Account preview</Copy>
			</Panel>
			<Field
				label="Display preview"
				value={name}
				onChangeText={(value) => {
					setName(value);
					setMessage("");
				}}
				maxLength={32}
			/>
		</>
	);
}
