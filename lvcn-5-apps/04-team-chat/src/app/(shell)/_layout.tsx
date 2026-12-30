import { CalendarDays, Ellipsis, MessageSquare, SquareMenu, Users } from 'lucide-react-native';
import { AppShell, type ShellConfig } from '@/components/shell';

const CONFIG: ShellConfig = {
  name: 'Team Chat',
  tagline: 'Messaging app',
  main: [
    { label: 'Inbox', href: '/', icon: MessageSquare, badge: '3' },
    { label: 'Actions', href: '/actions', icon: SquareMenu },
    { label: 'People', href: '/people', icon: Users },
    { label: 'Schedule', href: '/schedule', icon: CalendarDays },
  ],
  more: {
    label: 'More',
    icon: Ellipsis,
    items: [
      { label: 'Preferences', href: '/preferences' },
    ],
  },
};

export default function Layout() {
  return <AppShell config={CONFIG} />;
}
