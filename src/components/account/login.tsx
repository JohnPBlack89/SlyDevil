import { NavigationButton } from "@/components/navigation-button";
import { ContainerStyles } from "@/styles/containers";
import { useState } from "react";
import { ThemedText } from "../themed-text";
import { ThemedView } from "../themed-view";
import { ActionButton } from "../ui/action-button";
import { Check } from "../ui/check";
import { Field } from "../ui/field";
import { Notice } from "../ui/notice";
import { submitAccount } from "./submitFunction";

export default function AccountLogin() {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [remember, setRemember] = useState(false);
	const [message, setMessage] = useState("");
	const [error, setError] = useState(false);
	return (
		<>
			<ThemedText>Login Component</ThemedText>
			<NavigationButton href="/account?panel=view" variant="text">
				Preview account screen
			</NavigationButton>
			<NavigationButton href="/account?panel=create" variant="text">
				New here? Create an account
			</NavigationButton>
			<NavigationButton href="/" variant="secondary">
				Back to home
			</NavigationButton>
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
				placeholder="Enter your password"
				value={password}
				onChangeText={(value) => {
					setPassword(value);
					setMessage("");
				}}
				secureTextEntry
				autoCapitalize="none"
				autoComplete="current-password"
				onSubmitEditing={submitAccount}
			/>
			<ThemedView style={ContainerStyles.row}>
				<ThemedView style={ContainerStyles.split}>
					<Check
						label="Remember me"
						checked={remember}
						onChange={setRemember}
					/>
				</ThemedView>
				<ActionButton
					variant="text"
					onPress={() => {
						setError(false);
						setMessage(
							"Password recovery will be available when accounts are connected.",
						);
					}}
				>
					Forgot password?
				</ActionButton>
			</ThemedView>
			{message ? <Notice error={error}>{message}</Notice> : null}
			<ActionButton onPress={submitAccount}>Log in →</ActionButton>
		</>
	);
}
