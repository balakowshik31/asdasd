import { Screen } from '@/components/screen';
import { ButtonDemo, ToggleDemo } from '@/components/demos/buttons';

export default function Page() {
  return (
    <Screen title="Start" description="Buttons and toggles">
      <ButtonDemo />
      <ToggleDemo />
    </Screen>
  );
}
