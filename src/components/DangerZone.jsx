import { Button, Card, CloseButton, Dialog, Portal } from "@chakra-ui/react";
import { toaster } from "./ui/toaster";

export default function DangerZone() {
	function handleDelete() {
		toaster.create({
			type: "error",
			title: "Team deleted",
		});
	}

	return (
		<Card.Root borderColor="border.error">
			<Card.Header>
				<Card.Title color="fg.error">Danger zone</Card.Title>
			</Card.Header>
			<Card.Body>
				Deleting your team removes all members and data. This can't be undone.
			</Card.Body>
			<Card.Footer>
				<Dialog.Root>
					<Dialog.Trigger asChild>
						<Button colorPalette="red" variant="outline">
							Delete team
						</Button>
					</Dialog.Trigger>
					<Portal>
						<Dialog.Backdrop />
						<Dialog.Positioner>
							<Dialog.Content>
								<Dialog.Header>
									<Dialog.Title>Delete Acme team?</Dialog.Title>
								</Dialog.Header>
								<Dialog.Body>
									All members lose access right away. This cannot be undone.
								</Dialog.Body>
								<Dialog.Footer>
									<Dialog.ActionTrigger asChild>
										<Button variant="outline">Cancel</Button>
									</Dialog.ActionTrigger>
									<Dialog.ActionTrigger asChild>
										<Button colorPalette="red" onClick={handleDelete}>
											Delete
										</Button>
									</Dialog.ActionTrigger>
								</Dialog.Footer>
								<Dialog.CloseTrigger asChild>
									<CloseButton size="sm" />
								</Dialog.CloseTrigger>
							</Dialog.Content>
						</Dialog.Positioner>
					</Portal>
				</Dialog.Root>
			</Card.Footer>
		</Card.Root>
	);
}
