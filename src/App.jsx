import BillingsTab from "./components/BillingsTab";
import { Toaster } from "./components/ui/toaster";
import GeneralTab from "./components/GeneralTab";
import MembersTab from "./components/MembersTab";
import { Container, Stack, Tabs } from "@chakra-ui/react";
import PageHeader from "./components/PageHeader";

function App() {
	return (
		<Container py="8">
			<Toaster />
			<Stack>
				<PageHeader />
				<Tabs.Root defaultValue="general">
					<Tabs.List>
						<Tabs.Trigger value="general">General</Tabs.Trigger>
						<Tabs.Trigger value="members">Members</Tabs.Trigger>
						<Tabs.Trigger value="billing">Billing</Tabs.Trigger>
					</Tabs.List>
					<Tabs.Content value="general">
						<GeneralTab />
					</Tabs.Content>
					<Tabs.Content value="members">
						<MembersTab />
					</Tabs.Content>
					<Tabs.Content value="billing">
						<BillingsTab />
					</Tabs.Content>
				</Tabs.Root>
			</Stack>
		</Container>
	);
}

export default App;
