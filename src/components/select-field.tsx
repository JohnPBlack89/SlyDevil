import { useTheme } from "@/hooks/use-theme";
import { ContainerStyles } from "@/styles/containers";
import { useState } from "react";
import { Modal, ScrollView, View } from "react-native";
import { ActionButton } from "./action-button";
import { Copy } from "./copy";
import { Options } from "./options";

export function SelectField({
	label,
	options,
	value,
	onChange,
}: {
	label: string;
	options: string[];
	value: string;
	onChange: (value: string) => void;
}) {
	const [open, setOpen] = useState(false);
	const theme = useTheme();
	return (
		<View style={ContainerStyles.field}>
			<Copy style={ContainerStyles.label}>{label}</Copy>
			<ActionButton
				variant="secondary"
				accessibilityLabel={`${label}: ${value}`}
				accessibilityState={{ expanded: open }}
				onPress={() => setOpen(true)}
			>
				{value + "     ▾"}
			</ActionButton>
			<Modal
				visible={open}
				transparent
				animationType="fade"
				onRequestClose={() => setOpen(false)}
			>
				<View style={ContainerStyles.modalBackdrop}>
					<View
						accessibilityViewIsModal
						style={[
							ContainerStyles.modal,
							{ backgroundColor: theme.background, borderColor: theme.border },
						]}
					>
						<Copy heading>{label}</Copy>
						<ScrollView>
							<Options
								label="Choose an option"
								options={options}
								value={value}
								onChange={(choice) => {
									onChange(choice);
									setOpen(false);
								}}
							/>
						</ScrollView>
						<ActionButton variant="text" onPress={() => setOpen(false)}>
							Cancel
						</ActionButton>
					</View>
				</View>
			</Modal>
		</View>
	);
}
