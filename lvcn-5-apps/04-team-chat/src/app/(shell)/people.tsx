import { Screen } from '@/components/screen';
import { IdentityDemo, DisclosureDemo } from '@/components/demos/display';

export default function Page() {
  return (
    <Screen title="People" description="Profiles and details">
      <IdentityDemo />
      <DisclosureDemo />
    </Screen>
  );
}
