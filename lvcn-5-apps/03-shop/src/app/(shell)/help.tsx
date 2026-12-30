import { Screen } from '@/components/screen';
import { DisclosureDemo } from '@/components/demos/display';
import { PopupDemo } from '@/components/demos/overlays';

export default function Page() {
  return (
    <Screen title="Help" description="Common questions">
      <DisclosureDemo />
      <PopupDemo />
    </Screen>
  );
}
