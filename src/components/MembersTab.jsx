import {
	Avatar,
	VStack,
	Stack,
	Table,
	HStack,
	Badge,
	Button,
	Text,
	InputGroup,
	Input,
	EmptyState,
	Menu,
	IconButton,
	Portal,
	Pagination,
	ButtonGroup,
	Dialog,
} from "@chakra-ui/react";
import { members } from "./data/members";
import { useState } from "react";
import { LuSearch } from "react-icons/lu";
import {
	HiChevronLeft,
	HiChevronRight,
	HiOutlineDotsHorizontal,
	HiOutlinePlus,
} from "react-icons/hi";
import { toaster } from "./ui/toaster";

const ROLE_COLORS = {
	Owner: "green",
	Admin: "blue",
	Member: "gray",
};

const ROLE_ORDER = {
	Owner: 1,
	Admin: 2,
	Member: 3,
};

const ROLE_OPTIONS = [
	{ label: "Admin", value: "Admin" },
	{ label: "Member", value: "Member" },
];

const TABLE_HEADERS = ["Name", "Role", ""];
const PAGE_SIZE = 3;

export default function MembersTab() {
	const [search, setSearch] = useState("");
	const query = search.toLowerCase();
	const [page, setPage] = useState(1);
	const start = (page - 1) * PAGE_SIZE;
	const end = start + PAGE_SIZE;
	const [memberList, setMemberList] = useState(members);
	const [memberToRemove, setMemberToRemove] = useState(null);

	const filteredMembers = memberList.filter(
		(member) =>
			member.name.toLowerCase().includes(query) ||
			member.email.toLowerCase().includes(query),
	);

	const sortedMembers = [...filteredMembers].sort(
		(a, b) => ROLE_ORDER[a.role] - ROLE_ORDER[b.role],
	);

	const paginatedMembers = sortedMembers.slice(start, end);

	const handleSearchChange = (e) => {
		setSearch(e.target.value);
		setPage(1);
	};

	function handleRemove(member) {
		const updatedMemberList = memberList.filter(
			(item) => item.id !== member.id,
		);
		setMemberList(updatedMemberList);
		const newPageCount = Math.max(
			1,
			Math.ceil(updatedMemberList.length / PAGE_SIZE),
		);
		if (page > newPageCount) {
			setPage(newPageCount);
		}
		toaster.create({
			type: "error",
			title: `${member.name} removed`,
			action: {
				label: "Undo",
				onClick: () => setMemberList((current) => [...current, member]),
			},
		});
	}

	function handleRoleChange(member, newRole) {
		setMemberList((current) =>
			current.map((item) =>
				item.id === member.id ? { ...item, role: newRole } : item,
			),
		);
		toaster.
			create({
				type: "success",
				title: `${member.name} is now ${newRole === "Admin" ? "an" : "a"} ${newRole}`,
			});
	}

	function handleConfirmRemove() {
		handleRemove(memberToRemove);
		setMemberToRemove(null);
	}

	return (
		<Stack>
			<HStack>
				<InputGroup startElement={<LuSearch />}>
					<Input
						placeholder="Search members"
						onChange={handleSearchChange}
						value={search}
					/>
				</InputGroup>
				<Button>
					<HiOutlinePlus /> Invite
				</Button>
			</HStack>
			<Table.Root>
				<Table.Header>
					<Table.Row>
						{TABLE_HEADERS.map((header) => (
							<Table.ColumnHeader key={header}>{header}</Table.ColumnHeader>
						))}
					</Table.Row>
				</Table.Header>

				<Table.Body>
					{filteredMembers.length > 0 ? (
						paginatedMembers.map((member) => (
							<Table.Row key={member.id}>
								<Table.Cell>
									<HStack>
										<Avatar.Root>
											<Avatar.Fallback name={member.name} />
										</Avatar.Root>
										<VStack align="start">
											<Text fontWeight="medium">{member.name}</Text>
											<Text fontSize="sm" color="fg.muted">
												{member.email}
											</Text>
										</VStack>
									</HStack>
								</Table.Cell>
								<Table.Cell>
									<Badge colorPalette={ROLE_COLORS[member.role]} rounded="full">
										{member.role}
									</Badge>
								</Table.Cell>
								<Table.Cell>
									{member.role !== "Owner" && (
										<Menu.Root>
											<Menu.Trigger asChild>
												<IconButton
													variant="ghost"
													aria-label={`Options for ${member.name}`}>
													<HiOutlineDotsHorizontal />
												</IconButton>
											</Menu.Trigger>
											<Portal>
												<Menu.Positioner>
													<Menu.Content>
														<Menu.Root>
															<Menu.TriggerItem>
																Change role <HiChevronRight />
															</Menu.TriggerItem>
															<Portal>
																<Menu.Positioner>
																	<Menu.Content>
																		<Menu.RadioItemGroup
																			value={member.role}
																			onValueChange={(details) =>
																				handleRoleChange(member, details.value)
																			}>
																			{ROLE_OPTIONS.map((option) => (
																				<Menu.RadioItem key={option.value} value={option.value}>
																					{option.label}
																					<Menu.ItemIndicator />
																				</Menu.RadioItem>
																			))}
																		</Menu.RadioItemGroup>
																	</Menu.Content>
																</Menu.Positioner>
															</Portal>
														</Menu.Root>
														<Menu.Item
															value="remove"
															color="fg.error"
															_hover={{ bg: "bg.error" }}
															onClick={() => setMemberToRemove(member)}>
															Remove
														</Menu.Item>
													</Menu.Content>
												</Menu.Positioner>
											</Portal>
										</Menu.Root>
									)}
								</Table.Cell>
							</Table.Row>
						))
					) : (
						<Table.Row>
							<Table.Cell colSpan={TABLE_HEADERS.length}>
								<EmptyState.Root>
									<EmptyState.Content>
										<EmptyState.Indicator>
											<LuSearch />
										</EmptyState.Indicator>
										<VStack textAlign="center">
											<EmptyState.Title>No members found</EmptyState.Title>
											<EmptyState.Description>
												Try another name or email.
											</EmptyState.Description>
										</VStack>
									</EmptyState.Content>
								</EmptyState.Root>
							</Table.Cell>
						</Table.Row>
					)}
				</Table.Body>
			</Table.Root>
			{filteredMembers.length > 0 && (
				<Pagination.Root
					alignSelf="center"
					page={page}
					count={filteredMembers.length}
					pageSize={PAGE_SIZE}
					onPageChange={(details) => setPage(details.page)}>
					<ButtonGroup variant="ghost" size="sm">
						<Pagination.PrevTrigger asChild>
							<IconButton aria-label="Previous page">
								<HiChevronLeft />
							</IconButton>
						</Pagination.PrevTrigger>

						<Pagination.Items
							render={(item) => (
								<IconButton
									variant={{ base: "ghost", _selected: "subtle" }}
									color={{ base: "fg.subtle", _selected: "fg" }}>
									{item.value}
								</IconButton>
							)}
						/>

						<Pagination.NextTrigger asChild>
							<IconButton aria-label="Next page">
								<HiChevronRight />
							</IconButton>
						</Pagination.NextTrigger>
					</ButtonGroup>
				</Pagination.Root>
			)}
			<Dialog.Root
				open={memberToRemove !== null}
				onOpenChange={() => setMemberToRemove(null)}>
				<Portal>
					<Dialog.Backdrop />
					<Dialog.Positioner>
						<Dialog.Content>
							<Dialog.Header>
								<Dialog.Title>{`Remove ${memberToRemove?.name}`}</Dialog.Title>
							</Dialog.Header>
							<Dialog.Body>They'll lose access to the team.</Dialog.Body>
							<Dialog.Footer>
								<Button
									onClick={() => setMemberToRemove(null)}
									variant="outline">
									Cancel
								</Button>
								<Button onClick={handleConfirmRemove} colorPalette="red">
									Remove
								</Button>
							</Dialog.Footer>
						</Dialog.Content>
					</Dialog.Positioner>
				</Portal>
			</Dialog.Root>
		</Stack>
	);
}
