import * as React from 'react';
import { View, ScrollView, Platform } from 'react-native';
import { Slot, usePathname, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColorScheme } from 'nativewind';
import { ChevronDown, ChevronsUpDown, LogOut, Moon, MoreHorizontal, Plus, Settings, Sun, User, type LucideIcon } from 'lucide-react-native';
import {
  Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInput,
  SidebarInset, SidebarMenu, SidebarMenuAction, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, SidebarMenuSub,
  SidebarMenuSubButton, SidebarMenuSubItem, SidebarProvider, SidebarRail, SidebarSeparator, SidebarTrigger, useSidebar,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Icon } from '@/components/ui/icon';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Text } from '@/components/ui/text';
import { toast } from '@/components/ui/sonner';

export type NavItem = { label: string; href: string; icon: LucideIcon; badge?: string };
export type ShellConfig = {
  name: string;
  tagline: string;
  main: NavItem[];
  more: { label: string; icon: LucideIcon; items: { label: string; href: string }[] };
};

function Nav({ config }: { config: ShellConfig }) {
  const path = usePathname();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { setOpenMobile, state, isMobile } = useSidebar();
  const [query, setQuery] = React.useState('');
  const [open, setOpen] = React.useState(true);
  const rail = state === 'collapsed' && !isMobile;
  const go = (href: string) => {
    router.push(href as never);
    setOpenMobile(false);
  };
  const items = config.main.filter((i) => i.label.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <Sidebar collapsible="icon">
      <View className="flex-1" style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}>
        <SidebarHeader>
          <View className="flex-row items-center gap-2 px-1 py-1">
            <View className="bg-primary size-8 items-center justify-center rounded-lg">
              <Text className="text-primary-foreground font-bold">{config.name[0]}</Text>
            </View>
            {!rail && (
              <View className="flex-1">
                <Text className="text-sidebar-foreground text-sm font-semibold" numberOfLines={1}>{config.name}</Text>
                <Text className="text-muted-foreground text-xs" numberOfLines={1}>{config.tagline}</Text>
              </View>
            )}
          </View>
          {!rail && (
            <SidebarInput>
              <Input placeholder="Search menu" accessibilityLabel="Search menu" value={query} onChangeText={setQuery} className="h-9" />
            </SidebarInput>
          )}
        </SidebarHeader>
        <SidebarSeparator />
        <SidebarContent>
          <SidebarGroup className="p-0">
            <SidebarGroupLabel>Screens</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {items.map((item) => (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton isActive={path === item.href} onPress={() => go(item.href)} accessibilityLabel={item.label}>
                      <Icon as={item.icon} size={16} />
                      <Text>{item.label}</Text>
                    </SidebarMenuButton>
                    {item.badge ? (
                      <SidebarMenuBadge className="bg-primary">
                        <Text className="text-primary-foreground text-xs">{item.badge}</Text>
                      </SidebarMenuBadge>
                    ) : null}
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
          <SidebarGroup className="p-0">
            <SidebarGroupLabel>More</SidebarGroupLabel>
            <Collapsible open={open} onOpenChange={setOpen}>
              <SidebarMenu>
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton accessibilityLabel={config.more.label}>
                      <Icon as={config.more.icon} size={16} />
                      <Text className="flex-1">{config.more.label}</Text>
                      {!rail && <Icon as={ChevronDown} size={14} />}
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <SidebarMenuSub>
                      {config.more.items.map((s) => (
                        <SidebarMenuSubItem key={s.href}>
                          <SidebarMenuSubButton isActive={path === s.href} onPress={() => go(s.href)}>
                            <Text>{s.label}</Text>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton onPress={() => toast.show('New item created', { type: 'success' })} accessibilityLabel="Quick create">
                    <Icon as={Plus} size={16} />
                    <Text>Quick create</Text>
                  </SidebarMenuButton>
                  <SidebarMenuAction accessibilityLabel="Quick create options" onPress={() => toast.show('More options', { type: 'info' })}>
                    <Icon as={MoreHorizontal} size={14} />
                  </SidebarMenuAction>
                </SidebarMenuItem>
              </SidebarMenu>
            </Collapsible>
          </SidebarGroup>
        </SidebarContent>
        <SidebarSeparator />
        <SidebarFooter>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <SidebarMenuButton size="lg" accessibilityLabel="Account menu">
                <Avatar alt="Neat User" className="size-8">
                  <AvatarFallback><Text className="text-xs">NU</Text></AvatarFallback>
                </Avatar>
                <Text className="flex-1">Neat User</Text>
                {!rail && <Icon as={ChevronsUpDown} size={14} />}
              </SidebarMenuButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent side="top" className="w-56">
              <DropdownMenuLabel><Text>neat@example.com</Text></DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onPress={() => toast.show('Profile', { type: 'info' })}><Icon as={User} /><Text>Profile</Text></DropdownMenuItem>
              <DropdownMenuItem onPress={() => toast.show('Settings', { type: 'info' })}><Icon as={Settings} /><Text>Settings</Text></DropdownMenuItem>
              <DropdownMenuItem onPress={() => toast.show('Signed out', { type: 'success' })}><Icon as={LogOut} /><Text>Sign out</Text></DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarFooter>
      </View>
      <SidebarRail />
    </Sidebar>
  );
}

function Header({ config }: { config: ShellConfig }) {
  const path = usePathname();
  const insets = useSafeAreaInsets();
  const { colorScheme, toggleColorScheme } = useColorScheme();
  const all = [...config.main, ...config.more.items];
  const title = all.find((i) => i.href === path)?.label ?? 'Home';
  return (
    <View className="border-border bg-background border-b" style={{ paddingTop: insets.top }}>
      <View className="h-14 flex-row items-center gap-2 px-3">
        <SidebarTrigger />
        <Separator orientation="vertical" className="h-5" />
        <View className="flex-1">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem><Text className="text-muted-foreground text-sm">{config.name}</Text></BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem><BreadcrumbPage>{title}</BreadcrumbPage></BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </View>
        <Button variant="ghost" size="icon" onPress={toggleColorScheme} accessibilityLabel="Toggle theme">
          <Icon as={colorScheme === 'dark' ? Sun : Moon} size={18} />
        </Button>
      </View>
    </View>
  );
}

export function AppShell({ config }: { config: ShellConfig }) {
  // The footer and header read the sidebar context, so both live inside the provider.
  return (
    <SidebarProvider>
      <Nav config={config} />
      <SidebarInset>
        <Header config={config} />
        <View className="flex-1"><Slot /></View>
      </SidebarInset>
    </SidebarProvider>
  );
}
