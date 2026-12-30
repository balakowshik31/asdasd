import { Screen } from '@/components/screen';
import { ButtonDemo, ToggleDemo } from '@/components/demos/buttons';

export default function Page() {
  return (
    <Screen title="Buttons" description="Buttons and toggles">
      <ButtonDemo />
      <ToggleDemo />
    </Screen>
  );
}
