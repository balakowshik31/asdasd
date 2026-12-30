import { Blocks, ClipboardList, Ellipsis, Layers, LayoutGrid, MousePointerClick } from 'lucide-react-native';
import { AppShell, type ShellConfig } from '@/components/shell';

const CONFIG: ShellConfig = {
  name: 'Component Lab',
  tagline: 'All lvcn components',
  main: [
    { label: 'Buttons', href: '/', icon: MousePointerClick },
    { label: 'Forms', href: '/forms', icon: ClipboardList },
    { label: 'Display', href: '/display', icon: LayoutGrid },
    { label: 'Overlays', href: '/overlays', icon: Layers },
    { label: 'Blocks', href: '/blocks', icon: Blocks },
  ],
  more: {
    label: 'More',
    icon: Ellipsis,
    items: [
      { label: 'Sign in', href: '/sign-in' },
      { label: 'Sign up', href: '/sign-up' },
    ],
  },
};

export default function Layout() {
  return <AppShell config={CONFIG} />;
}
