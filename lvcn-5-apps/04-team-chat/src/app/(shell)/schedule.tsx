import { Screen } from '@/components/screen';
import { CalendarDemo } from '@/components/demos/forms';
import { ToggleDemo, ButtonDemo } from '@/components/demos/buttons';

export default function Page() {
  return (
    <Screen title="Schedule" description="Plan a meeting">
      <CalendarDemo />
      <ToggleDemo />
      <ButtonDemo />
    </Screen>
  );
}
