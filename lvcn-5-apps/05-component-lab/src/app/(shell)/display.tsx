import { Screen } from '@/components/screen';
import { FeedbackDemo, IdentityDemo, DisclosureDemo, MediaDemo } from '@/components/demos/display';

export default function Page() {
  return (
    <Screen title="Display" description="Content and feedback">
      <FeedbackDemo />
      <IdentityDemo />
      <DisclosureDemo />
      <MediaDemo />
    </Screen>
  );
}
