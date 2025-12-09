import { Backdrop, CircularProgress } from '@mui/material';
import { useContext } from 'react';
import { LoadingDataContext } from '../context/LoadingContext';

const LoaderScreen = () => {
	const loading = useContext(LoadingDataContext);
	return (
		<Backdrop
			sx={(theme) => ({ color: '#fff', zIndex: theme.zIndex.drawer + 1 })}
			open={loading}
		>
			<CircularProgress color='inherit' />
		</Backdrop>
	);
};

export default LoaderScreen;
