import { Box, Fade, Step, StepLabel, Stepper } from '@mui/material';
import { lazy, Suspense, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useForm } from '../hooks/useForm';
import Spinner from '../components/Spinner';
import RegistrationFormButtons from '../components/RegistrationFormButtons';

// Lazy load form components for better performance
const PersonalInfo = lazy(() => import('../components/PersonalInfo'));
const FamilyFinancialInfo = lazy(
	() => import('../components/FamilyFinancialInfo')
);
const SituationDescription = lazy(
	() => import('../components/SituationDescription')
);
const ReviewInfo = lazy(() => import('../components/ReviewInfo'));

const stepConfig = [
	{
		id: 'personal-info',
		translationKey: 'navigation.steps.personalInformation',
	},
	{
		id: 'family-financial',
		translationKey: 'navigation.steps.familyFinancialInfo',
	},
	{
		id: 'situation-description',
		translationKey: 'navigation.steps.situationDescriptions',
	},
	{
		id: 'review-submit',
		translationKey: 'navigation.steps.reviewAndSubmit',
	},
];

const RegistrationForm = () => {
	const { t } = useTranslation();
	const { currentStep } = useForm();

	// Steps array for stepper
	const steps = stepConfig.map((step) => t(step.translationKey));

	// Current step component rendering with lazy loading
	const renderCurrentStep = useMemo(() => {
		switch (currentStep) {
			case 1:
				return <PersonalInfo />;
			case 2:
				return <FamilyFinancialInfo />;
			case 3:
				return <SituationDescription />;
			case 4:
				return <ReviewInfo />;
			default:
				return null;
		}
	}, [currentStep]);

	return (
		<>
			<Fade in timeout={1000}>
				<Stepper
					activeStep={currentStep - 1}
					alternativeLabel
					sx={{
						'& .MuiStepLabel-label': {
							fontSize: { xs: '0.75rem', sm: '0.875rem', md: '1rem' },
							marginTop: { xs: 1, sm: 1.5 },
							textAlign: 'center',
							transition: 'all 0.3s ease',
						},
						'& .MuiStepLabel-labelContainer': {
							width: '100%',
						},
						'& .MuiStep-root': {
							padding: { xs: 0, sm: '0 8px' },
						},
						'& .MuiStepConnector-root': {
							top: '12px',
							transition: 'all 0.3s ease',
							'& .MuiStepConnector-line': {
								minHeight: '2px',
								borderTopWidth: '2px',
								borderRadius: '1px',
								transition: 'border-color 0.3s ease',
							},
						},
						'& .MuiStepIcon-root': {
							transition: 'all 0.3s ease',
						},
						mb: { xs: 2, sm: 3 },
						width: '100%',
						overflow: 'hidden',
					}}
				>
					{steps.map((label, index) => (
						<Step key={`${stepConfig[index]?.id}-${index}`}>
							<StepLabel>{label}</StepLabel>
						</Step>
					))}
				</Stepper>
			</Fade>
			<Box
				sx={{
					p: { xs: 1, sm: 2, md: 3 },
					maxWidth: '100%',
					overflow: 'hidden',
				}}
			>
				<Suspense fallback={<Spinner />}>{renderCurrentStep}</Suspense>
				<RegistrationFormButtons totalSteps={steps.length} />
			</Box>
		</>
	);
};

export default RegistrationForm;
