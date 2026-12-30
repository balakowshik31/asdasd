import { Screen } from '@/components/screen';
import { ChoiceDemo, TextFieldsDemo } from '@/components/demos/forms';

export default function Page() {
  return (
    <Screen title="Settings" description="Workspace preferences">
      <ChoiceDemo />
      <TextFieldsDemo />
    </Screen>
  );
}
