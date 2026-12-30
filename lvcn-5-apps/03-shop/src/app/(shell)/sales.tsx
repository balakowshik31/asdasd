import { Screen } from '@/components/screen';
import { FeedbackDemo } from '@/components/demos/display';
import { Stats } from '@/blocks/stats-01';

export default function Page() {
  return (
    <Screen title="Sales" description="Store performance">
      <Stats />
      <FeedbackDemo />
    </Screen>
  );
}
