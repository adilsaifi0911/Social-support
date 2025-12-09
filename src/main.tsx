import { createRoot } from 'react-dom/client';

import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import App from './App.tsx';

import LoaderScreen from './components/LoaderScreen.tsx';
import './index.css';
import LandingPage from './pages/LandingPage.tsx';
import RegistrationForm from './pages/RegistrationForm.tsx';
import SuccessPage from './pages/SuccessPage.tsx';
import AppProviders from './providers/AppProviders.tsx';
import './utils/i18n';

// Get the root element
const rootElement = document.getElementById('root');
if (!rootElement) {
	throw new Error('Failed to find the root element');
}

const root = createRoot(rootElement);

const router = createBrowserRouter([
	{
		element: <App />,
		path: '/',
		children: [
			{
				element: <LandingPage />,
				path: '/',
			},
			{
				element: <RegistrationForm />,
				path: '/register',
			},
			{
				element: <SuccessPage />,
				path: '/complete',
			},
		],
	},
]);

root.render(
	<AppProviders>
		<RouterProvider router={router} />
		<LoaderScreen />
	</AppProviders>
);
