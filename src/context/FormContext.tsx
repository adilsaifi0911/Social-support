import { yupResolver } from '@hookform/resolvers/yup';
import type { PropsWithChildren } from 'react';
import React, { createContext, useCallback, useEffect, useState } from 'react';
import type { UseFormReturn } from 'react-hook-form';
import { useForm } from 'react-hook-form';
import { formDataDefaults } from '../data/defaultData';
import familyFinancialSchema from '../schema/familyFinancialSchema';
import personalInfoSchema from '../schema/personalInfoSchema';
import situationDescriptionSchema from '../schema/situationDescriptionSchema';
import type {
	FormDataType,
	FamilyFinancialDataType,
	PersonalInfoDataType,
	SituationDescriptionDataType,
} from '../types/formDataType';

export type FormContextType = {
	// Form data
	formData: FormDataType;
	// Form methods for each step
	personalInfoForm: UseFormReturn<PersonalInfoDataType>;
	familyFinancialForm: UseFormReturn<FamilyFinancialDataType>;
	situationDescriptionForm: UseFormReturn<SituationDescriptionDataType>;
	// Navigation state
	currentStep: number;
	setCurrentStep: (step: number) => void;
	// Form validation
	validateCurrentStep: () => Promise<boolean>;
	// Reset
	resetForm: () => void;
};

const FormContext = createContext<FormContextType | undefined>(
	undefined
);

export const FormProvider: React.FC<PropsWithChildren> = ({
	children,
}) => {
	// Form data state
	const [formData, setFormData] = useState<FormDataType>(() => {
		// Try to load from localStorage on initialization
		const saved = localStorage.getItem('socialSupportForm');
		if (saved) {
			try {
				return JSON.parse(saved);
			} catch (error) {
				console.error('Failed to parse saved form data:', error);
			}
		}
		return formDataDefaults;
	});

	// Current step state
	const [currentStep, setCurrentStep] = useState(() => {
		// Try to load from localStorage on initialization
		const saved = localStorage.getItem('socialSupportFormStep');
		if (saved) {
			try {
				return +saved;
			} catch (error) {
				console.error('Failed to parse saved form data:', error);
			}
		}
		return 1;
	});

	// Form instances for each step with validation
	const personalInfoForm = useForm<PersonalInfoDataType>({
		resolver: yupResolver(personalInfoSchema),
		defaultValues: formData.personalInfo,
		mode: 'onChange',
	});

	const familyFinancialForm = useForm<FamilyFinancialDataType>({
		resolver: yupResolver(familyFinancialSchema),
		defaultValues: formData.familyFinancialInfo,
		mode: 'onChange',
	});

	const situationDescriptionForm = useForm<SituationDescriptionDataType>({
		resolver: yupResolver(situationDescriptionSchema),
		defaultValues: formData.situationDescription,
		mode: 'onChange',
	});

	// Validation function for current step
	const validateCurrentStep = useCallback(async (): Promise<boolean> => {
		let stepValid = false;
		switch (currentStep) {
			case 1:
				stepValid = await personalInfoForm.trigger();
				if (stepValid) {
					setFormData((prev) => ({
						...prev,
						personalInfo: personalInfoForm.getValues(),
					}));
				}
				break;
			case 2:
				stepValid = await familyFinancialForm.trigger();
				if (stepValid) {
					setFormData((prev) => ({
						...prev,
						familyFinancialInfo: familyFinancialForm.getValues(),
					}));
				}
				break;
			case 3:
				stepValid = await situationDescriptionForm.trigger();
				if (stepValid) {
					setFormData((prev) => ({
						...prev,
						situationDescription: situationDescriptionForm.getValues(),
					}));
				}
				break;
			default:
				return true;
		}
		return stepValid;
	}, [
		currentStep,
		personalInfoForm,
		familyFinancialForm,
		situationDescriptionForm,
	]);

	// Reset form
	const resetForm = useCallback(() => {
		setFormData(formDataDefaults);
		setCurrentStep(1);
		personalInfoForm.reset(formDataDefaults.personalInfo);
		familyFinancialForm.reset(formDataDefaults.familyFinancialInfo);
		situationDescriptionForm.reset(formDataDefaults.situationDescription);
		localStorage.removeItem('socialSupportForm');
		localStorage.removeItem('socialSupportFormStep');
	}, [personalInfoForm, familyFinancialForm, situationDescriptionForm]);

	// Auto-save to localStorage when data changes
	React.useEffect(() => {
		try {
			localStorage.setItem(
				'socialSupportForm',
				JSON.stringify(formData)
			);
		} catch (error) {
			console.error('Failed to save form data:', error);
		}
	}, [formData]);

	useEffect(() => {
		try {
			localStorage.setItem(
				'socialSupportFormStep',
				currentStep.toString()
			);
		} catch (error) {
			console.error('Failed to save form step:', error);
		}
	}, [currentStep]);

	const contextValue: FormContextType = {
		formData,
		personalInfoForm,
		familyFinancialForm,
		situationDescriptionForm,
		currentStep,
		setCurrentStep,
		validateCurrentStep,
		resetForm,
	};

	return (
		<FormContext.Provider value={contextValue}>
			{children}
		</FormContext.Provider>
	);
};

export default FormContext;
