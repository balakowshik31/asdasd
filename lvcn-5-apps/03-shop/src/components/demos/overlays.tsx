import * as React from 'react';
import { View } from 'react-native';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { BottomSheet, BottomSheetClose, BottomSheetContent, BottomSheetDescription, BottomSheetHeader, BottomSheetTitle, BottomSheetTrigger } from '@/components/ui/bottom-sheet';
import { Button } from '@/components/ui/button';
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from '@/components/ui/context-menu';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/components/ui/hover-card';
import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarSeparator, MenubarTrigger } from '@/components/ui/menubar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Text } from '@/components/ui/text';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { toast } from '@/components/ui/sonner';
import { Row, Section } from '@/components/screen';

const say = (title: string) => () => toast.show(title, { type: 'info' });

export function DialogDemo() {
  return (
    <Section title="Dialog, alert dialog and sheets">
      <Row>
        <Dialog>
          <DialogTrigger asChild><Button variant="outline"><Text>Dialog</Text></Button></DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Edit profile</DialogTitle><DialogDescription>Changes are saved for this session.</DialogDescription></DialogHeader>
            <DialogFooter><DialogClose asChild><Button><Text>Done</Text></Button></DialogClose></DialogFooter>
          </DialogContent>
        </Dialog>
        <AlertDialog>
          <AlertDialogTrigger asChild><Button variant="destructive"><Text>Delete</Text></Button></AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader><AlertDialogTitle>Delete this item?</AlertDialogTitle><AlertDialogDescription>You cannot undo this.</AlertDialogDescription></AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel><Text>Cancel</Text></AlertDialogCancel>
              <AlertDialogAction onPress={say('Deleted')}><Text>Delete item</Text></AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        <Sheet>
          <SheetTrigger asChild><Button variant="outline"><Text>Side sheet</Text></Button></SheetTrigger>
          <SheetContent side="right">
            <SheetHeader><SheetTitle>Filters</SheetTitle><SheetDescription>Narrow down the list.</SheetDescription></SheetHeader>
            <SheetClose asChild><Button><Text>Apply</Text></Button></SheetClose>
          </SheetContent>
        </Sheet>
        <BottomSheet>
          <BottomSheetTrigger asChild><Button variant="secondary"><Text>Bottom sheet</Text></Button></BottomSheetTrigger>
          <BottomSheetContent>
            <BottomSheetHeader><BottomSheetTitle>Share</BottomSheetTitle><BottomSheetDescription>Send this to a friend.</BottomSheetDescription></BottomSheetHeader>
            <BottomSheetClose asChild><Button className="mt-4"><Text>Close</Text></Button></BottomSheetClose>
          </BottomSheetContent>
        </BottomSheet>
      </Row>
    </Section>
  );
}

export function MenuDemo() {
  const [grid, setGrid] = React.useState(true);
  return (
    <Section title="Dropdown menu, menubar and context menu">
      <Menubar>
        <MenubarMenu value="file">
          <MenubarTrigger><Text>File</Text></MenubarTrigger>
          <MenubarContent><MenubarItem onPress={say('New file')}><Text>New</Text></MenubarItem><MenubarSeparator /><MenubarItem onPress={say('Exported')}><Text>Export</Text></MenubarItem></MenubarContent>
        </MenubarMenu>
        <MenubarMenu value="edit">
          <MenubarTrigger><Text>Edit</Text></MenubarTrigger>
          <MenubarContent><MenubarItem onPress={say('Copied')}><Text>Copy</Text></MenubarItem><MenubarItem onPress={say('Pasted')}><Text>Paste</Text></MenubarItem></MenubarContent>
        </MenubarMenu>
      </Menubar>
      <DropdownMenu>
        <DropdownMenuTrigger asChild><Button variant="outline"><Text>Open menu</Text></Button></DropdownMenuTrigger>
        <DropdownMenuContent className="w-52">
          <DropdownMenuLabel><Text>View</Text></DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuCheckboxItem checked={grid} onCheckedChange={setGrid}><Text>Grid layout</Text></DropdownMenuCheckboxItem>
          <DropdownMenuItem onPress={say('Refreshed')}><Text>Refresh</Text></DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <ContextMenu>
        <ContextMenuTrigger>
          <View className="border-border h-20 items-center justify-center rounded-lg border border-dashed"><Text className="text-muted-foreground">Long press or right click</Text></View>
        </ContextMenuTrigger>
        <ContextMenuContent className="w-48"><ContextMenuItem onPress={say('Renamed')}><Text>Rename</Text></ContextMenuItem><ContextMenuItem onPress={say('Archived')}><Text>Archive</Text></ContextMenuItem></ContextMenuContent>
      </ContextMenu>
    </Section>
  );
}

export function PopupDemo() {
  return (
    <Section title="Popover, tooltip, hover card and toast">
      <Row>
        <Popover>
          <PopoverTrigger asChild><Button variant="outline"><Text>Popover</Text></Button></PopoverTrigger>
          <PopoverContent className="w-64"><Text>Popover content goes here.</Text></PopoverContent>
        </Popover>
        <Tooltip>
          <TooltipTrigger asChild><Button variant="outline"><Text>Tooltip</Text></Button></TooltipTrigger>
          <TooltipContent><Text>Helpful hint</Text></TooltipContent>
        </Tooltip>
        <HoverCard>
          <HoverCardTrigger asChild><Button variant="link"><Text>@expo</Text></Button></HoverCardTrigger>
          <HoverCardContent className="w-64"><Text>Build apps for Android, iOS and web.</Text></HoverCardContent>
        </HoverCard>
        <Button onPress={() => toast.show('Invite sent', { type: 'success', description: 'They will get an email.' })}><Text>Show toast</Text></Button>
      </Row>
    </Section>
  );
}
