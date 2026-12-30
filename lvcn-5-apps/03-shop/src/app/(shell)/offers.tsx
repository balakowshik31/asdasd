import { Screen } from '@/components/screen';
import { ButtonDemo } from '@/components/demos/buttons';
import { DialogDemo } from '@/components/demos/overlays';
import { IdentityDemo } from '@/components/demos/display';

export default function Page() {
  return (
    <Screen title="Offers" description="Deals and alerts">
      <ButtonDemo />
      <DialogDemo />
      <IdentityDemo />
    </Screen>
  );
}
