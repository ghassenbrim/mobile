import { useState } from 'react';
import { Switch } from 'react-native';
import AppText from '../../components/AppText';
import AppPicker from '../../components/AppPicker';
import type { Category } from '../../data/categories';
import InlineChoices from '../../provided/m07/InlineChoices';
import LabPage from '../../provided/LabPage';
export default function PickerLab() {
  const [category, setCategory] = useState<Category | null>(null);
  const [visible, setVisible] = useState(false);
  const [available, setAvailable] = useState(false);
  return <LabPage>
    <AppText variant="title">Category and availability</AppText>
    <AppText>Available for collection: {available ? 'Yes' : 'No'}</AppText>
    <Switch accessibilityLabel="Available for collection" value={available} onValueChange={setAvailable} />
    <AppPicker accessibilityLabel="Listing category" icon="grid-outline" selectedItem={category} onPress={() => setVisible(true)} />
    {visible ? <InlineChoices onSelect={item => { setCategory(item); setVisible(false); }} onCancel={() => setVisible(false)} /> : null}
    <AppText accessibilityLiveRegion="polite">Selected category: {category?.label ?? 'None'}</AppText>
  </LabPage>;
}
