import { useState } from 'react';
import AppText from '../components/AppText';
import AppForm from '../provided/m08/forms/AppForm';
import AppFormField from '../provided/m08/forms/AppFormField';
import SubmitButton from '../provided/m08/forms/SubmitButton';
import AppFormPicker from '../components/forms/AppFormPicker';
import LabPage from '../provided/LabPage';
import { categories } from '../data/categories';
import { categoryIds, emptyListing, type ListingValues } from '../provided/m08/listingContract';
import * as Yup from 'yup';
import { parsePrice } from '../utils/parsePrice';
// TODO M08.4.2: create Yup listingSchema using the documented title, price, category and description rules.
const listingSchema = Yup.object({
  title: Yup.string()
    .trim()
    .required('Enter a title.')
    .min(3, 'Use at least 3 characters.')
    .max(80, 'Use 80 characters or fewer.'),
  price: Yup.string()
    .required('Enter a valid price.')
    .test('valid-price', 'Enter a valid price.', (value) => parsePrice(value ?? '') !== null),
  categoryId: Yup.string()
    .required('Choose a category.')
    .oneOf(categoryIds, 'Choose a category.'),
  description: Yup.string().trim().max(500, 'Use 500 characters or fewer.'),
});
export default function ListingEditScreen() {
  const [feedback, setFeedback] = useState('Starter: validation and local confirmation are not implemented.');
  return <LabPage>
    <AppText variant="title">Edit a mock listing</AppText>
    <AppText>Price: EUR 0.01–10000, dot decimal separator, at most two decimals. Description: optional, at most 500 characters.</AppText>
    <AppForm<ListingValues> initialValues={emptyListing} validationSchema={listingSchema}
      // TODO M08.4.3: connect validationSchema, reject invalid price and show a local confirmation.
      onSubmit={(values, helpers) => {
        const price = parsePrice(values.price);
        if (price === null || !Number.isFinite(price)) {
          setFeedback('Unable to preview listing: enter a valid price.');
          helpers.setSubmitting(false);
          return;
        }

        const categoryLabel = categories.find((category) => category.id === values.categoryId)?.label;
        const formattedPrice = new Intl.NumberFormat('en-IE', {
          style: 'currency',
          currency: 'EUR',
        }).format(price);
        setFeedback(
          `Local preview: "${values.title.trim()}" in ${categoryLabel ?? values.categoryId} for ${formattedPrice}. Nothing was published or sent.`,
        );
        helpers.setSubmitting(false);
      }}>
      <AppFormField name="title" accessibilityLabel="Listing title" placeholder="Vintage desk lamp" />
      {/* TODO M08.4.4: add price (decimal-pad), category and multiline description fields using the supplied components. */}
      <AppFormField name="price" accessibilityLabel="Price in euros" placeholder="0.00 EUR" keyboardType="decimal-pad" />
      <AppFormPicker name="categoryId" accessibilityLabel="Listing category" />
      <AppFormField name="description" accessibilityLabel="Listing description"
        placeholder="Describe condition, dimensions, and collection details." multiline numberOfLines={4} />
      <SubmitButton label="Preview listing locally" />
    </AppForm>
    <AppText accessibilityLiveRegion="polite">{feedback}</AppText>
  </LabPage>;
}
