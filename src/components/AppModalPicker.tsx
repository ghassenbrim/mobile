import { useState } from 'react';
import { FlatList, Modal, View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppButton from './AppButton';
import AppText from './AppText';
import ListItem from './ListItem';
import PickerTrigger from '../provided/m07/PickerTrigger';
import { categories, type Category } from '../data/categories';
import { theme } from '../theme/theme';
export type AppModalPickerProps = {
  value: Category | null; onChange: (item: Category | null) => void; accessibilityLabel: string;
};
export default function AppModalPicker({ value, onChange, accessibilityLabel }: AppModalPickerProps) {
  const [visible, setVisible] = useState(false);

  const cancelSelection = () => setVisible(false);
  const selectCategory = (category: Category) => {
    onChange(category);
    setVisible(false);
  };
  const clearCategory = () => {
    onChange(null);
    setVisible(false);
  };

  return (
    <View>
      <PickerTrigger selectedItem={value} onPress={() => setVisible(true)} accessibilityLabel={accessibilityLabel} />
      <Modal visible={visible} animationType="slide" onRequestClose={cancelSelection}>
        <SafeAreaView style={styles.container}>
          <AppText variant="title" accessibilityRole="header">Choose a category</AppText>
          <FlatList<Category>
            data={categories}
            keyExtractor={(category) => category.id}
            extraData={value?.id}
            style={styles.list}
            contentContainerStyle={styles.listContent}
            renderItem={({ item }) => (
              <ListItem
                title={item.label}
                icon={item.icon}
                selected={item.id === value?.id}
                onPress={() => selectCategory(item)}
              />
            )}
          />
          <View style={styles.actions}>
            <AppButton label="Cancel category selection" onPress={cancelSelection} variant="secondary" />
            <AppButton label="Clear category" onPress={clearCategory} variant="secondary" />
          </View>
        </SafeAreaView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: theme.spacing.md,
    gap: theme.spacing.md,
  },
  list: { flex: 1 },
  listContent: { gap: theme.spacing.sm },
  actions: { gap: theme.spacing.sm },
});
