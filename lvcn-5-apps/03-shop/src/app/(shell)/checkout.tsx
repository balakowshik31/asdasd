import { Screen } from '@/components/screen';
import { TextFieldsDemo, ChoiceDemo, OtpDemo } from '@/components/demos/forms';

export default function Page() {
  return (
    <Screen title="Checkout" description="Address and payment choices">
      <TextFieldsDemo />
      <ChoiceDemo />
      <OtpDemo />
    </Screen>
  );
}
