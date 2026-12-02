import {
	Badge,
	Breadcrumb,
	Heading,
	HStack,
	Stack,
	Text,
} from "@chakra-ui/react";
import { HiSlash } from "react-icons/hi2";

export default function PageHeader() {
	return (
		<Stack>
			<Breadcrumb.Root>
				<Breadcrumb.List>
					<Breadcrumb.Item>
						<Breadcrumb.Link href="#">Home</Breadcrumb.Link>
					</Breadcrumb.Item>
					<Breadcrumb.Separator>
						<HiSlash />
					</Breadcrumb.Separator>
					<Breadcrumb.Item>
						<Breadcrumb.Link href="#">Teams</Breadcrumb.Link>
					</Breadcrumb.Item>
					<Breadcrumb.Separator>
						<HiSlash />
					</Breadcrumb.Separator>
					<Breadcrumb.Item>
						<Breadcrumb.CurrentLink>Acme</Breadcrumb.CurrentLink>
					</Breadcrumb.Item>
				</Breadcrumb.List>
			</Breadcrumb.Root>

			<HStack>
				<Heading size="2xl">Acme team</Heading>
				<Badge colorPalette="blue" rounded="full" variant="subtle">
					Pro
				</Badge>
			</HStack>
			<Text color="fg.muted">
				Manage your team's profile, members and billing.
			</Text>
		</Stack>
	);
}
