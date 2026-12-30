import { Screen } from '@/components/screen';
import { TextFieldsDemo, ChoiceDemo, OtpDemo, CalendarDemo } from '@/components/demos/forms';

export default function Page() {
  return (
    <Screen title="Forms" description="All form controls">
      <TextFieldsDemo />
      <ChoiceDemo />
      <OtpDemo />
      <CalendarDemo />
    </Screen>
  );
}
