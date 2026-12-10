import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';
import { theme } from '../theme/theme';
import Icon from './Icon';
import type { IconName } from './Icon';
export type AppTextInputProps = TextInputProps & { icon?: IconName };
export default function AppTextInput({
  icon,
  style,
  placeholderTextColor,
  multiline,
  ...props
}: AppTextInputProps) {
  return (
    <View style={styles.container}>
      {icon ? (
        <Icon
          name={icon}
          size={24}
          color={theme.colors.muted}
          backgroundColor="transparent"
        />
      ) : null}
      <TextInput
        {...props}
        multiline={multiline}
        placeholderTextColor={placeholderTextColor ?? theme.colors.muted}
        style={[
          styles.input,
          multiline && styles.multiline,
          style,
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    minHeight: 52,
    paddingHorizontal: theme.spacing.md,
    gap: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radii.small,
    backgroundColor: theme.colors.surface,
  },
  input: {
    flex: 1,
    minHeight: 48,
    paddingVertical: 10,
    color: theme.colors.text,
    fontSize: 16,
  },
  multiline: {
    minHeight: 112,
    paddingVertical: 12,
    textAlignVertical: 'top',
  },
});
