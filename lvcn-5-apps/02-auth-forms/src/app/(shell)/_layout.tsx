import { ClipboardList, Ellipsis, House, LogIn, UserPlus } from 'lucide-react-native';
import { AppShell, type ShellConfig } from '@/components/shell';

const CONFIG: ShellConfig = {
  name: 'Sign Up Kit',
  tagline: 'Auth and forms app',
  main: [
    { label: 'Start', href: '/', icon: House },
    { label: 'Profile form', href: '/form', icon: ClipboardList },
    { label: 'Sign in', href: '/sign-in', icon: LogIn },
    { label: 'Sign up', href: '/sign-up', icon: UserPlus },
  ],
  more: {
    label: 'More',
    icon: Ellipsis,
    items: [
      { label: 'Verify code', href: '/verify' },
    ],
  },
};

export default function Layout() {
  return <AppShell config={CONFIG} />;
}
