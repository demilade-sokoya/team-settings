import { Badge, Box, Stat } from "@chakra-ui/react";

export default function StatCard({ label, value, change, prefix }) {
	const isUp = change > 0;

	return (
		<Box bg="bg.muted" borderRadius="md" p="4">
			<Stat.Root>
				<Stat.Label>{label}</Stat.Label>
				<Stat.ValueText>{value}</Stat.ValueText>
				{(change > 0 || change < 0) && (
					<Badge colorPalette={isUp ? "green" : "red"} variant="plain" px="0">
						{isUp ? <Stat.UpIndicator /> : <Stat.DownIndicator />}
						<Stat.HelpText color="inherit">
							{prefix}
							{Math.abs(change)} from last week
						</Stat.HelpText>
					</Badge>
				)}
			</Stat.Root>
		</Box>
	);
}
