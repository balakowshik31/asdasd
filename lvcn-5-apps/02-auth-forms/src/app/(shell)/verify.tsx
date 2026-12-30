import { Screen } from '@/components/screen';
import { OtpDemo, CalendarDemo } from '@/components/demos/forms';

export default function Page() {
  return (
    <Screen title="Verify code" description="One-time code and date">
      <OtpDemo />
      <CalendarDemo />
    </Screen>
  );
}
