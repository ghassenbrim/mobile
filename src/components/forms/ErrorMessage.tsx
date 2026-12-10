import AppText from '../AppText';
import { theme } from '../../theme/theme';
export type ErrorMessageProps = { error?: string; visible?: boolean };
export default function ErrorMessage({ error, visible }: ErrorMessageProps) {
  return visible && error ? (
    <AppText accessibilityLiveRegion="polite" style={{ color: theme.colors.danger }}>
      Error: {error}
    </AppText>
  ) : null;
}
