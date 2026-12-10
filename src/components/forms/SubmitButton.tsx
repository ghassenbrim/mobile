import { useFormikContext } from 'formik';
import AppButton from '../AppButton';
export default function SubmitButton({ label }: { label: string }) {
  const { handleSubmit, isSubmitting } = useFormikContext();

  return (
    <AppButton
      label={isSubmitting ? 'Submitting...' : label}
      onPress={() => handleSubmit()}
      disabled={isSubmitting}
    />
  );
}
