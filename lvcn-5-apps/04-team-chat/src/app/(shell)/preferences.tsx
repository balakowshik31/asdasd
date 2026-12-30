import { Screen } from '@/components/screen';
import { ChoiceDemo, TextFieldsDemo } from '@/components/demos/forms';

export default function Page() {
  return (
    <Screen title="Preferences" description="Notifications and profile">
      <ChoiceDemo />
      <TextFieldsDemo />
    </Screen>
  );
}
