import { useState } from 'react';
import { Formik } from 'formik';
import * as Yup from 'yup';
import AppText from '../../components/AppText';
import AppTextInput from '../../components/AppTextInput';
import AppButton from '../../components/AppButton';
import LabPage from '../../provided/LabPage';
import ErrorText from '../../provided/m08/ErrorText';
export type LoginValues = { email: string; password: string };

const loginSchema = Yup.object({
  email: Yup.string().trim().required('Email is required.').email('Enter a valid email address.'),
  password: Yup.string().required('Password is required.').min(8, 'Use at least eight characters.'),
});

export default function ValidationLab() {
  const [feedback, setFeedback] = useState('Mock values only. No authentication or network request.');
  return <LabPage>
    <AppText variant="title">Local login form</AppText>
    <Formik<LoginValues> initialValues={{ email: '', password: '' }} validationSchema={loginSchema}
      onSubmit={(values, helpers) => {
        setFeedback('Local login submitted for ' + (values.email || 'a demo email') + '. No authentication performed.');
        void helpers.setFieldValue('password', '', false);
        helpers.setSubmitting(false);
      }}>
      {({ values, errors, touched, handleChange, handleBlur, handleSubmit, isSubmitting }) => <>
        <AppTextInput accessibilityLabel="Email" placeholder="Email" icon="mail-outline"
          value={values.email} onChangeText={handleChange('email')} onBlur={handleBlur('email')}
          keyboardType="email-address" autoCapitalize="none" autoCorrect={false} />
        <ErrorText visible={Boolean(touched.email)} error={errors.email} />
        <AppTextInput accessibilityLabel="Password" placeholder="Mock password" icon="lock-closed-outline"
          value={values.password} onChangeText={handleChange('password')} onBlur={handleBlur('password')}
          secureTextEntry autoCapitalize="none" autoCorrect={false} />
        <ErrorText visible={Boolean(touched.password)} error={errors.password} />
        <AppButton label="Submit local login" disabled={isSubmitting} onPress={() => handleSubmit()} />
      </>}
    </Formik>
    <AppText accessibilityLiveRegion="polite">{feedback}</AppText>
  </LabPage>;
}
