import { useState } from "react";

export function submitAccount() {
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [confirm, setConfirm] = useState("");
	const [terms, setTerms] = useState(false);
	const [message, setMessage] = useState("");
	const [error, setError] = useState(false);
	let invalid = "";
	if (!name.trim()) invalid = "Enter a display name.";
	else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
		invalid = "Enter a valid email address.";
	else if (password.length < 8)
		invalid = "Use at least 8 characters for your password.";
	else if (password !== confirm) invalid = "Your passwords do not match.";
	else if (!terms)
		invalid = "Agree to the Terms and Privacy Policy to continue.";
	setError(!!invalid);
	setMessage(
		invalid ||
			"Account creation is not connected yet. Your details have not been sent or saved.",
	);
}
