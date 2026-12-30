import { Screen } from '@/components/screen';
import { DialogDemo, MenuDemo, PopupDemo } from '@/components/demos/overlays';

export default function Page() {
  return (
    <Screen title="Overlays" description="Dialogs, menus and popups">
      <DialogDemo />
      <MenuDemo />
      <PopupDemo />
    </Screen>
  );
}
