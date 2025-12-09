import { useCallback } from 'react';
import { Box, Button } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import { useForm } from '../hooks/useForm';
import useLoader from '../hooks/useLoader';
import registrationService from '../services/registrationService';
import { useDialogs } from '@toolpad/core/useDialogs';

type Props = {
	totalSteps: number;
};

const RegistrationFormButtons = ({ totalSteps }: Props) => {
	const { t } = useTranslation();
	const navigate = useNavigate();
	const {
		currentStep,
		setCurrentStep,
		resetForm,
		validateCurrentStep,
		formData,
	} = useForm();
	const showLoader = useLoader();
	const dialogs = useDialogs();

	const isFinalStep = currentStep === totalSteps;

	// Handle next step with validation
	const handleNext = useCallback(async () => {
		const isValid = await validateCurrentStep();
		if (isValid) {
			setCurrentStep(currentStep + 1);
		}
	}, [currentStep, setCurrentStep, validateCurrentStep]);

	const handleSubmit = async () => {
		showLoader(true); // Set loading state
		// Handle form submission
		const response = await registrationService.postRegistrationData(formData);
		showLoader(false); // Reset loading state
		if (response.status) {
			resetForm();
			navigate('/complete');
		} else {
			// Handle registration error
			dialogs.alert(response.message);
		}
	};

	if (currentStep > totalSteps) return null;

	return (
		<Box display={'flex'} justifyContent={'space-between'} sx={{ mt: 2 }}>
			<Button
				variant='contained'
				onClick={() => {
					if (currentStep === 1) {
						navigate('/');
						resetForm();
						return;
					}
					setCurrentStep(currentStep - 1);
				}}
			>
				{t('navigation.buttons.back')}
			</Button>
			<Button
				variant='contained'
				onClick={isFinalStep ? handleSubmit : handleNext}
				color={isFinalStep ? 'success' : 'primary'}
			>
				{isFinalStep
					? t('navigation.buttons.submit')
					: t('navigation.buttons.next')}
			</Button>
		</Box>
	);
};

export default RegistrationFormButtons;
