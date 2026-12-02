import {
	Avatar,
	Card,
	FileUpload,
	HStack,
	Field,
	Input,
	Button,
	Textarea,
	Text,
	Switch,
	SegmentGroup,
	Separator,
	Stack,
} from "@chakra-ui/react";
import { useState } from "react";

import { toaster } from "./ui/toaster";

import { HiUpload } from "react-icons/hi";
import { useTheme } from "next-themes";

const MAX_LENGTH = 200;
const THEME_OPTIONS = [
	{ label: "Light", value: "light" },
	{ label: "Dark", value: "dark" },
	{ label: "System", value: "system" },
];

const INITIAL_FORM = {
	name: "Acme Team",
	description: "We build things.",
	isNameInvalid: false,
	isPublic: true,
	avatar: "",
};

export default function ProfileForm() {
	const [description, setDescription] = useState(INITIAL_FORM.description);
	const [name, setName] = useState(INITIAL_FORM.name);
	const [isNameInvalid, setIsNameInvalid] = useState(
		INITIAL_FORM.isNameInvalid,
	);
	const [isPublic, setIsPublic] = useState(INITIAL_FORM.isPublic);
	const { theme, setTheme } = useTheme();
	const [avatar, setAvatar] = useState(INITIAL_FORM.avatar);

	function handleSave() {
		if (name.trim().length === 0) {
			setIsNameInvalid(true);
		} else {
			setIsNameInvalid(false);
			toaster.create({
				type: "success",
				title: "Settings saved",
			});
		}
	}

	function handleCancel() {
		setDescription(INITIAL_FORM.description);
		setName(INITIAL_FORM.name);
		setIsNameInvalid(INITIAL_FORM.isNameInvalid);
		setIsPublic(INITIAL_FORM.isPublic);
		setAvatar(INITIAL_FORM.avatar);
	}

	function handleNameChange(e) {
		setName(e.target.value);
		setIsNameInvalid(false);
	}

	function handleLogoChange(details) {
		const file = details.acceptedFiles[0];
		if (file) {
			setAvatar(URL.createObjectURL(file));
		}
	}

	return (
		<Card.Root>
			<Card.Header>
				<Card.Title>Team profile</Card.Title>
				<Card.Description>
					This is how your team appears to others.
				</Card.Description>
			</Card.Header>
			<Card.Body>
				<Stack gap="4">
					<HStack>
						<Avatar.Root>
							{avatar.length > 0 && <Avatar.Image src={avatar} />}
							<Avatar.Fallback name={name} />
						</Avatar.Root>
						<FileUpload.Root
							accept={["image/*"]}
							maxFiles={1}
							onFileChange={handleLogoChange}>
							<FileUpload.HiddenInput />
							<FileUpload.Trigger asChild>
								<Button variant="outline" size="sm">
									<HiUpload />
									Change logo
								</Button>
							</FileUpload.Trigger>
						</FileUpload.Root>
					</HStack>

					<Field.Root required invalid={isNameInvalid}>
						<Field.Label>
							Team name <Field.RequiredIndicator />
						</Field.Label>
						<Input
							placeholder="Product Team"
							value={name}
							onChange={handleNameChange}
						/>
						<Field.ErrorText width="full">
							<Field.ErrorIcon />
							Enter a team name
						</Field.ErrorText>
					</Field.Root>
					<Field.Root>
						<Field.Label>Description</Field.Label>
						<Textarea
							placeholder="What does your team do?"
							value={description}
							maxLength={MAX_LENGTH}
							onChange={(e) => setDescription(e.target.value)}
						/>
						<Field.HelperText w="full">
							<HStack justify="space-between" w="full">
								<Text>Shown on your public page</Text>
								{description.length} / {MAX_LENGTH}
							</HStack>
						</Field.HelperText>
					</Field.Root>
					<Switch.Root
						checked={isPublic}
						onCheckedChange={(details) => setIsPublic(details.checked)}
						justifyContent="space-between"
						w="full">
						<Stack gap="0">
							<Switch.Label>Public profile</Switch.Label>
							<Text textStyle="xs" color="fg.muted">
								Anyone with a link can view.
							</Text>
						</Stack>

						<Switch.HiddenInput />
						<Switch.Control />
					</Switch.Root>
					<SegmentGroup.Root
						value={theme}
						onValueChange={(details) => setTheme(details.value)}>
						<SegmentGroup.Indicator />
						<SegmentGroup.Items items={THEME_OPTIONS} />
					</SegmentGroup.Root>
					<Separator />
				</Stack>
			</Card.Body>

			<Card.Footer justifyContent="flex-end">
				<Button variant="ghost" onClick={handleCancel}>
					Cancel
				</Button>
				<Button onClick={handleSave}>Save changes</Button>
			</Card.Footer>
		</Card.Root>
	);
}
