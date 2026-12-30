import { Screen } from '@/components/screen';
import { ButtonDemo } from '@/components/demos/buttons';
import { FeedbackDemo } from '@/components/demos/display';
import { Stats } from '@/blocks/stats-01';

export default function Page() {
  return (
    <Screen title="Overview" description="Key numbers and actions">
      <Stats />
      <ButtonDemo />
      <FeedbackDemo />
    </Screen>
  );
}
