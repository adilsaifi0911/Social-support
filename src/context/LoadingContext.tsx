import {
	createContext,
	useCallback,
	useState,
	type FC,
	type PropsWithChildren,
} from 'react';

// Create a new context
const LoadingDataContext = createContext(false);
const LoadingSetDataContext = createContext<(show: boolean) => void>((show) => {
	console.log(show);
});

// Create a provider component
const LoadingProvider: FC<PropsWithChildren> = ({ children }) => {
	const [loadingCount, setLoadingCount] = useState(0);

	const setLoading = useCallback((show: boolean) => {
		setLoadingCount((count) => (show ? count + 1 : Math.max(count - 1, 0)));
	}, []);

	const loading = loadingCount > 0;

	// Provide the context value to child components
	return (
		<LoadingSetDataContext.Provider value={setLoading}>
			<LoadingDataContext.Provider value={loading}>
				{children}
			</LoadingDataContext.Provider>
		</LoadingSetDataContext.Provider>
	);
};

export { LoadingSetDataContext, LoadingDataContext, LoadingProvider };
