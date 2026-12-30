import { Screen } from '@/components/screen';
import { DisclosureDemo, IdentityDemo } from '@/components/demos/display';
import { CalendarDemo } from '@/components/demos/forms';

export default function Page() {
  return (
    <Screen title="Reports" description="Ranges and schedules">
      <DisclosureDemo />
      <CalendarDemo />
      <IdentityDemo />
    </Screen>
  );
}
