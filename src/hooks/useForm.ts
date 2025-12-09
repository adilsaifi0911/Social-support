import { useContext } from 'react';
import FormContext from '../context/FormContext';
import type { FormContextType } from '../context/FormContext';

// Custom hook to use the form context
export const useForm = (): FormContextType => {
	const context = useContext(FormContext);
	if (!context) {
		throw new Error('useForm must be used within an FormProvider');
	}
	return context;
};
