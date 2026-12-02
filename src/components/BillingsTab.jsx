import { Alert, Progress, SimpleGrid, HStack, Stack } from "@chakra-ui/react";
import StatCard from "./StatCard";

export default function BillingsTab() {
	return (
		<Stack gap="4">
			<SimpleGrid columns={{ base: 1, md: 3 }} gap="4">
				<StatCard label="Plan" value="Pro"></StatCard>
				<StatCard
					label="Monthly cost"
					value="$80"
					change={10}
					prefix="$"></StatCard>
				<StatCard label="Seats" value="8/10"></StatCard>
			</SimpleGrid>

			<Progress.Root value={80} shape="full">
				<HStack justify="space-between">
					<Progress.Label>Seats Used</Progress.Label>
					<Progress.ValueText color="fg.muted" />
				</HStack>

				<Progress.Track>
					<Progress.Range />
				</Progress.Track>
			</Progress.Root>

			<Alert.Root status="info">
				<Alert.Indicator />
				<Alert.Content>
					<Alert.Title>Renewal coming up</Alert.Title>
					<Alert.Description>Your plan renews on Dec 12.</Alert.Description>
				</Alert.Content>
			</Alert.Root>
		</Stack>
	);
}
