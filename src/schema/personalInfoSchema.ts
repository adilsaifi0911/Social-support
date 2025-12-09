import * as yup from 'yup';
import i18n from 'i18next';
import { subYears } from 'date-fns';

const MIN_AGE = 18;
const MIN_AGE_DATE = subYears(new Date(), MIN_AGE); // today's date minus 18 years

const personalInfoSchema = yup.object({
	name: yup
		.string()
		.required(() =>
			i18n.t('validation.errors.required', {
				field: i18n.t('personalInfo.fields.name'),
			})
		)
		.min(2, ({ min }) =>
			i18n.t('validation.errors.minChars', {
				field: i18n.t('personalInfo.fields.name'),
				min,
			})
		),
	nationalId: yup
		.string()
		.required(() =>
			i18n.t('validation.errors.required', {
				field: i18n.t('personalInfo.fields.nationalId'),
			})
		)
		.matches(
			/^(784|٧٨٤)-[0-9\u0660-\u0669]{4}-[0-9\u0660-\u0669]{7}-[A-Za-z0-9\u0660-\u0669]$/,
			() =>
				i18n.t('validation.errors.invalidFormat', {
					field: i18n.t('personalInfo.fields.nationalId'),
					format: i18n.t('format.nationalId'),
				})
		),
	dateOfBirth: yup
		.date()
		.transform((value, originalValue) => {
			return originalValue === '' ? null : value; // <-- key fix
		})
		.max(MIN_AGE_DATE, () =>
			i18n.t('validation.errors.age18Above', {
				field: i18n.t('personalInfo.fields.dateOfBirth'),
				years: MIN_AGE,
			})
		)
		.required(() =>
			i18n.t('validation.errors.required', {
				field: i18n.t('personalInfo.fields.dateOfBirth'),
			})
		),
	gender: yup.string().required(() =>
		i18n.t('validation.errors.required', {
			field: i18n.t('personalInfo.fields.gender'),
		})
	),
	address: yup
		.string()
		.required(() =>
			i18n.t('validation.errors.required', {
				field: i18n.t('personalInfo.fields.address'),
			})
		)
		.min(10, ({ min }) =>
			i18n.t('validation.errors.minChars', {
				field: i18n.t('personalInfo.fields.address'),
				min,
			})
		),
	city: yup
		.string()
		.required(() =>
			i18n.t('validation.errors.required', {
				field: i18n.t('personalInfo.fields.city'),
			})
		)
		.min(2, ({ min }) =>
			i18n.t('validation.errors.minChars', {
				field: i18n.t('personalInfo.fields.city'),
				min,
			})
		),
	state: yup
		.string()
		.required(() =>
			i18n.t('validation.errors.required', {
				field: i18n.t('personalInfo.fields.state'),
			})
		)
		.min(2, ({ min }) =>
			i18n.t('validation.errors.minChars', {
				field: i18n.t('personalInfo.fields.state'),
				min,
			})
		),
	country: yup
		.string()
		.required(() =>
			i18n.t('validation.errors.required', {
				field: i18n.t('personalInfo.fields.country'),
			})
		)
		.min(2, ({ min }) =>
			i18n.t('validation.errors.minChars', {
				field: i18n.t('personalInfo.fields.country'),
				min,
			})
		),
	phone: yup
		.string()
		.required(() =>
			i18n.t('validation.errors.required', {
				field: i18n.t('personalInfo.fields.phone'),
			})
		)
		.matches(
			/^\+?[0-9\u0660-\u0669]{1,4}[ -]?(\(?[0-9\u0660-\u0669]{1,5}\)?)[0-9\u0660-\u0669 -]{4,14}$/,
			() => i18n.t('validation.errors.invalidPhone')
		),
	email: yup
		.string()
		.required(() =>
			i18n.t('validation.errors.required', {
				field: i18n.t('personalInfo.fields.email'),
			})
		)
		.email(() => i18n.t('validation.errors.invalidEmail')),
});

export default personalInfoSchema;
