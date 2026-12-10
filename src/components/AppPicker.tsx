import { Pressable, StyleSheet } from 'react-native';
import AppText from './AppText';
import Icon from './Icon';
import type { IconName } from './Icon';
import type { Category } from '../data/categories';
import { theme } from '../theme/theme';
export type AppPickerProps = {
  selectedItem: Category | null; onPress: () => void; placeholder?: string; icon?: IconName; accessibilityLabel: string;
};
export default function AppPicker({ selectedItem, onPress, placeholder = 'Choose a category', icon, accessibilityLabel }: AppPickerProps) {
  // TODO M07.2.1: show the controlled selected label or placeholder and optional leading Icon.
  // TODO M07.2.2: connect onPress, accessibility value/hint and visible pressed feedback.
  const label = selectedItem?.label ?? placeholder;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{ text: label }}
      accessibilityHint="Opens category choices"
      onPress={onPress}
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
    >
      {icon ? (
        <Icon name={icon} size={24} color={theme.colors.muted} backgroundColor="transparent" />
      ) : null}
      <AppText style={styles.label}>{label}</AppText>
      <Icon name="chevron-down" size={24} color={theme.colors.muted} backgroundColor="transparent" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 52,
    padding: theme.spacing.md,
    gap: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radii.small,
    backgroundColor: theme.colors.surface,
  },
  label: {
    flex: 1,
    flexShrink: 1,
  },
  pressed: {
    opacity: 0.65,
  },
});
