import { Screen } from '@/components/screen';
import { MenuDemo, PopupDemo, DialogDemo } from '@/components/demos/overlays';

export default function Page() {
  return (
    <Screen title="Actions" description="Menus and popups">
      <MenuDemo />
      <PopupDemo />
      <DialogDemo />
    </Screen>
  );
}
