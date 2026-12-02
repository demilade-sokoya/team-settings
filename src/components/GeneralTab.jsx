import { Stack } from "@chakra-ui/react";
import ProfileForm from "./ProfileForm";
import DangerZone from "./DangerZone";

export default function GeneralTab() {
	return (
		<Stack>
			<ProfileForm />
			<DangerZone />
		</Stack>
	);
}
