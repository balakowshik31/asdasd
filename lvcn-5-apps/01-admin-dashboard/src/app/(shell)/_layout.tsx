import { Blocks, ChartNoAxesCombined, Ellipsis, LayoutDashboard, Users } from 'lucide-react-native';
import { AppShell, type ShellConfig } from '@/components/shell';

const CONFIG: ShellConfig = {
  name: 'Admin Desk',
  tagline: 'Dashboard app',
  main: [
    { label: 'Overview', href: '/', icon: LayoutDashboard },
    { label: 'Team', href: '/team', icon: Users, badge: '4' },
    { label: 'Reports', href: '/reports', icon: ChartNoAxesCombined },
    { label: 'Blocks', href: '/blocks', icon: Blocks },
  ],
  more: {
    label: 'More',
    icon: Ellipsis,
    items: [
      { label: 'Settings', href: '/settings' },
    ],
  },
};

export default function Layout() {
  return <AppShell config={CONFIG} />;
}
