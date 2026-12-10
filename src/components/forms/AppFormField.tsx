import { useFormikContext } from 'formik';
import { View } from 'react-native';
import AppTextInput, { type AppTextInputProps } from '../AppTextInput';
import ErrorMessage from './ErrorMessage';
import { theme } from '../../theme/theme';
export type AppFormFieldProps = Omit<AppTextInputProps, 'value' | 'defaultValue' | 'onChangeText' | 'onBlur'> & { name: string };
export default function AppFormField({ name, ...props }: AppFormFieldProps) {
  const { values, handleChange, handleBlur, errors, touched } =
    useFormikContext<Record<string, string>>();
  const error = errors[name];

  return (
    <View style={{ gap: theme.spacing.xs }}>
      <AppTextInput
        {...props}
        value={values[name] ?? ''}
        onChangeText={handleChange(name)}
        onBlur={handleBlur(name)}
      />
      <ErrorMessage
        visible={Boolean(touched[name])}
        error={typeof error === 'string' ? error : undefined}
      />
    </View>
  );
}
