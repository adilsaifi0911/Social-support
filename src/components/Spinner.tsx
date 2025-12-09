import { Box, CircularProgress } from "@mui/material";

const Spinner = () => (
	<Box
		display='flex'
		justifyContent='center'
		alignItems='center'
		minHeight='200px'
	>
		<CircularProgress />
	</Box>
);

export default Spinner;
