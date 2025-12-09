import { Suspense, type FC, type PropsWithChildren } from 'react';
import ErrorBoundary from '../components/ErrorBoundary';
import TranslationLoader from '../components/TranslationLoader';
import { LoadingProvider } from '../context/LoadingContext';
import RTLThemeProvider from '../theme/RTLThemeProvider';
import { FormProvider } from '../context/FormContext';
import { DialogsProvider } from '@toolpad/core/useDialogs';

const AppProviders: FC<PropsWithChildren> = ({ children }) => {
	return (
		<ErrorBoundary>
			<Suspense fallback={<TranslationLoader />}>
				<LoadingProvider>
					<RTLThemeProvider>
						<FormProvider>
							<DialogsProvider>{children}</DialogsProvider>
						</FormProvider>
					</RTLThemeProvider>
				</LoadingProvider>
			</Suspense>
		</ErrorBoundary>
	);
};

export default AppProviders;
