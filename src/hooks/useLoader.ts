import { useContext } from 'react';

import { LoadingSetDataContext } from '../context/LoadingContext';

const useLoader = () => {
	const setLoading = useContext(LoadingSetDataContext);

	return setLoading;
};

export default useLoader;
