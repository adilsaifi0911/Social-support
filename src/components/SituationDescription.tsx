import { HelpOutline } from '@mui/icons-material';
import { Alert, Box, Button, TextField, Typography } from '@mui/material';
import { useDialogs } from '@toolpad/core/useDialogs';
import { useTranslation } from 'react-i18next';
import { useForm } from '../hooks/useForm';
import aiService from '../services/aiService';
import type { SituationDescriptionDataType } from '../types/formDataType';
import Confirmation from './Confirmation';
import useLoader from '../hooks/useLoader';
import type { MouseEventHandler } from 'react';
import useOptions from '../hooks/useOptions';

// Step 3 - Situation Descriptions with AI Assistance
const SituationDescription = () => {
	const { t } = useTranslation();
	const { personalInfoForm, situationDescriptionForm, familyFinancialForm } =
		useForm();
	const dialogs = useDialogs();
	const showLoader = useLoader();

	const {
		register,
		formState: { errors },
		setValue,
		setFocus,
	} = situationDescriptionForm;

	const genderOptions = useOptions('genderOptions');
	const maritalStatusOptions = useOptions('maritalStatusOptions');
	const employmentStatusOptions = useOptions('employmentStatusOptions');
	const housingStatusOptions = useOptions('housingStatusOptions');

	const familyFinancialValues = familyFinancialForm.getValues();
	const personalInfoValues = personalInfoForm.getValues();

	const getGenderLabel = () => {
		const option = genderOptions.find(
			(option) => option.value === personalInfoValues.gender
		);
		return option ? option.label : personalInfoValues.gender;
	};

	const getMaritalStatusLabel = () => {
		const option = maritalStatusOptions.find(
			(option) => option.value === familyFinancialValues.maritalStatus
		);
		return option ? option.label : familyFinancialValues.maritalStatus;
	};

	const getEmploymentStatusLabel = () => {
		const option = employmentStatusOptions.find(
			(option) => option.value === familyFinancialValues.employmentStatus
		);
		return option ? option.label : familyFinancialValues.employmentStatus;
	};

	const getHousingStatusLabel = () => {
		const option = housingStatusOptions.find(
			(option) => option.value === familyFinancialValues.housingStatus
		);
		return option ? option.label : familyFinancialValues.housingStatus;
	};

	const getUserPrompt = (promtFor: keyof SituationDescriptionDataType) => {
		const aboutMe = `I am ${getGenderLabel()}, ${getMaritalStatusLabel()}, have ${familyFinancialValues.dependents} dependents, housing status is ${getHousingStatusLabel()}, employment is ${getEmploymentStatusLabel()} and my total monthly income is ${familyFinancialValues.monthlyIncome}.`;
		let promptLabel = '';
		switch (promtFor) {
			case 'currentFinancialSituation':
				promptLabel = `current financial situation.`;
				break;
			case 'employmentCircumstances':
				promptLabel = `employment circumstances.`;
				break;
			case 'reasonForApplying':
				promptLabel = `reason for applying for social support.`;
				break;
			default:
				return '';
		}

		return `help me describe my ${promptLabel} ${aboutMe}.`;
	};

	const onCloseDialog = async ({
		action,
		category,
		text,
	}: {
		action: 'accept' | 'reject' | 'edit';
		category: keyof SituationDescriptionDataType;
		text?: string;
	}) => {
		if (action === 'reject') {
			// Set focus back to the same field and return
			setTimeout(() => setFocus(category), 0);
			return;
		}

		setValue(category, text || '');

		// Set Focus on same field case of edited else on next field
		setTimeout(
			() =>
				setFocus(
					action === 'edit'
						? category
						: category === 'currentFinancialSituation'
							? 'employmentCircumstances'
							: category === 'employmentCircumstances'
								? 'reasonForApplying'
								: 'reasonForApplying'
				),
			0
		);
	};

	const handleAI = async (field: keyof SituationDescriptionDataType) => {
		showLoader(true); // Wait for OpenAI to respond
		const response = await aiService.getAIResponse(field, getUserPrompt(field));
		showLoader(false); // Enable UI after OpenAI response

		if (response?.status && response?.data) {
			await dialogs.open(
				Confirmation,
				{ text: response.data || 'No response from AI.', category: field },
				{
					onClose: onCloseDialog,
				}
			);
			return;
		} else {
			dialogs.alert('Failed to get AI suggestion. Please try again later.');
			console.error('AI service error:', response.message);
		}
	};

	const onClickHandle: MouseEventHandler<HTMLDivElement> = (e) => {
		const target = e.target as HTMLElement;
		if (target.tagName === 'BUTTON') {
			const field = target.dataset.field;
			if (field) {
				handleAI(field as keyof SituationDescriptionDataType);
			}
		}
	};

	return (
		<Box onClick={onClickHandle}>
			<Typography variant='h6' sx={{ mb: 2 }}>
				{t('situationDescription.title')}
			</Typography>
			<TextField
				{...register('currentFinancialSituation')}
				label={t('situationDescription.fields.currentFinancialSituation')}
				multiline
				rows={4}
				fullWidth
				margin='normal'
				error={!!errors.currentFinancialSituation}
				helperText={errors.currentFinancialSituation?.message}
				slotProps={{ inputLabel: { shrink: true } }}
			/>
			<Button
				variant='outlined'
				color='primary'
				startIcon={<HelpOutline />}
				sx={{ mb: 2 }}
				data-field='currentFinancialSituation'
			>
				{t('navigation.buttons.helpMeWrite')}
			</Button>

			<TextField
				{...register('employmentCircumstances')}
				label={t('situationDescription.fields.employmentCircumstances')}
				multiline
				rows={4}
				fullWidth
				margin='normal'
				error={!!errors.employmentCircumstances}
				helperText={errors.employmentCircumstances?.message}
				slotProps={{ inputLabel: { shrink: true } }}
			/>
			<Button
				variant='outlined'
				color='primary'
				startIcon={<HelpOutline />}
				sx={{ mb: 2 }}
				data-field='employmentCircumstances'
			>
				{t('navigation.buttons.helpMeWrite')}
			</Button>

			<TextField
				{...register('reasonForApplying')}
				label={t('situationDescription.fields.reasonForApplying')}
				multiline
				rows={4}
				fullWidth
				margin='normal'
				error={!!errors.reasonForApplying}
				helperText={errors.reasonForApplying?.message}
				slotProps={{ inputLabel: { shrink: true } }}
			/>
			<Button
				variant='outlined'
				color='primary'
				startIcon={<HelpOutline />}
				sx={{ mb: 2 }}
				data-field='reasonForApplying'
			>
				{t('navigation.buttons.helpMeWrite')}
			</Button>

			{/* Show validation summary */}
			{Object.keys(errors).length > 0 && (
				<Alert severity='error' sx={{ mt: 2 }}>
					{t('validation.pleaseFixErrors')}
				</Alert>
			)}
		</Box>
	);
};

export default SituationDescription;
