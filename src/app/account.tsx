import EditAccount from "@/components/account/edit";
import AccountLogin from "@/components/account/login";
import MyAccount from "@/components/account/my-account";
import SignUp from "@/components/account/sign-up";
import { Screen } from "@/components/screen";
import { useLocalSearchParams } from "expo-router";

export default function AccountViewScreen() {
	const { panel } = useLocalSearchParams<{ panel?: string }>();
	return (
		<Screen
			title="Account"
			subtitle="The name other players see when you join a room."
		>
			panel === "edit" ? <EditAccount /> ; panel === "login" ?<AccountLogin />;
			panel === "signup" ? <SignUp />; panel === "view" ? <MyAccount />;
		</Screen>
	);
}
