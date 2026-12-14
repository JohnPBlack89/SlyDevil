import { NavigationButton } from "@/components/navigation-button";
import { useState } from "react";
import { ThemedText } from "../themed-text";
import { ActionButton } from "../ui/action-button";
import { Check } from "../ui/check";
import { Field } from "../ui/field";
import { submitAccount } from "./submitFunction";

export default function SignUp() {
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [confirm, setConfirm] = useState("");
	const [terms, setTerms] = useState(false);
	const [message, setMessage] = useState("");
	const [error, setError] = useState(false);

	return (
		<>
			<ThemedText>Account Sign Up</ThemedText>
			<NavigationButton href="/account?panel=login" variant="text">
				Already have an account? Log in
			</NavigationButton>
			<NavigationButton href="/" variant="secondary">
				Back to home
			</NavigationButton>
			<Field
				label="Display name"
				placeholder="Johnny"
				value={name}
				onChangeText={(value) => {
					setName(value);
					setMessage("");
				}}
				autoComplete="nickname"
				maxLength={32}
			/>
			<Field
				label="Email address"
				placeholder="you@example.com"
				value={email}
				onChangeText={(value) => {
					setEmail(value);
					setMessage("");
				}}
				autoCapitalize="none"
				autoCorrect={false}
				keyboardType="email-address"
				autoComplete="email"
			/>
			<Field
				label="Password"
				placeholder="Create a password"
				hint="Use at least 8 characters."
				value={password}
				onChangeText={(value) => {
					setPassword(value);
					setMessage("");
				}}
				secureTextEntry
				autoCapitalize="none"
				autoComplete="new-password"
			/>
			<Field
				label="Confirm password"
				placeholder="Re-enter your password"
				value={confirm}
				onChangeText={(value) => {
					setConfirm(value);
					setMessage("");
				}}
				secureTextEntry
				autoCapitalize="none"
				autoComplete="new-password"
				onSubmitEditing={submitAccount}
			/>

			<ActionButton onPress={submitAccount}>Create account →</ActionButton>

			<Check
				label="I agree to the Terms and Privacy Policy"
				checked={terms}
				onChange={setTerms}
			/>
		</>
	);
}

/*


			<Notice>
				Account preview. Registration and legal documents are not available yet.
			</Notice>
			
		*/
