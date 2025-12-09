import { Box, Button, Typography, Paper } from '@mui/material';
import CheckCircle from '@mui/icons-material/CheckCircle';
import { useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';

const SuccessPage = () => {
	const navigate = useNavigate();
	const { t } = useTranslation();
	return (
		<Box
			sx={{
				display: 'flex',
				justifyContent: 'center',
				alignItems: 'center',
				p: 2,
			}}
		>
			<Paper
				elevation={4}
				sx={{
					p: 4,
					maxWidth: 450,
					textAlign: 'center',
					borderRadius: 3,
				}}
			>
				<CheckCircle color='success' sx={{ fontSize: 70, mb: 2 }} />

				<Typography variant='h4' fontWeight={600} gutterBottom>
					{t('app.registrationComplete')}
				</Typography>

				<Typography variant='body1' color='text.secondary' mb={3}>
					{t('app.formInReview')}
				</Typography>

				<Button
					variant='contained'
					size='large'
					fullWidth
					onClick={() => navigate('/')}
				>
					{t('navigation.buttons.home')}
				</Button>
			</Paper>
		</Box>
	);
};

export default SuccessPage;
