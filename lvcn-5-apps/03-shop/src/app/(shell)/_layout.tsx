import { CreditCard, Ellipsis, Store, Tag, TrendingUp } from 'lucide-react-native';
import { AppShell, type ShellConfig } from '@/components/shell';

const CONFIG: ShellConfig = {
  name: 'Neat Shop',
  tagline: 'Store app',
  main: [
    { label: 'Store', href: '/', icon: Store },
    { label: 'Checkout', href: '/checkout', icon: CreditCard },
    { label: 'Sales', href: '/sales', icon: TrendingUp },
    { label: 'Offers', href: '/offers', icon: Tag, badge: '2' },
  ],
  more: {
    label: 'More',
    icon: Ellipsis,
    items: [
      { label: 'Help', href: '/help' },
    ],
  },
};

export default function Layout() {
  return <AppShell config={CONFIG} />;
}
