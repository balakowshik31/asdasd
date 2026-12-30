import { Screen } from '@/components/screen';
import { TextFieldsDemo, ChoiceDemo } from '@/components/demos/forms';

export default function Page() {
  return (
    <Screen title="Profile form" description="Every input control">
      <TextFieldsDemo />
      <ChoiceDemo />
    </Screen>
  );
}
