import { useState } from "react";
import { Copy } from "../copy";
import { Field } from "../field";
import { Panel } from "../panel";
import { ThemedText } from "../themed-text";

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
