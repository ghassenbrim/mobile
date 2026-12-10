import { useFormikContext } from 'formik';
import { View } from 'react-native';
import AppModalPicker from '../AppModalPicker';
import ErrorMessage from '../../provided/m08/forms/ErrorMessage';
import { categories } from '../../data/categories';
export type AppFormPickerProps = { name: string; accessibilityLabel: string };
export default function AppFormPicker({ name, accessibilityLabel }: AppFormPickerProps) {
  // TODO M08.4.1: connect category ID, setFieldValue, setFieldTouched and the matching readable error through Formik.
  const { values, setFieldValue, setFieldTouched, errors, touched } =
    useFormikContext<Record<string, string>>();
  const selectedCategory = categories.find((category) => category.id === values[name]) ?? null;
  const error = errors[name];

  return (
    <View style={{ gap: 4 }}>
      <AppModalPicker
        value={selectedCategory}
        onChange={(category) => {
          void setFieldValue(name, category?.id ?? '');
          void setFieldTouched(name, true);
        }}
        accessibilityLabel={accessibilityLabel}
      />
      <ErrorMessage
        visible={Boolean(touched[name])}
        error={typeof error === 'string' ? error : undefined}
      />
    </View>
  );
}
