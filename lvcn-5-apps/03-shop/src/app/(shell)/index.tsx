import * as React from 'react';
import { View } from 'react-native';
import { Screen, Section } from '@/components/screen';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Text } from '@/components/ui/text';
import { toast } from '@/components/ui/sonner';
import { MediaDemo } from '@/components/demos/display';

const PRODUCTS = [
  { name: 'Headphones', price: 79 },
  { name: 'Smart watch', price: 129 },
  { name: 'Backpack', price: 49 },
];

export default function Page() {
  const [cart, setCart] = React.useState<Record<string, number>>({});
  const total = PRODUCTS.reduce((sum, p) => sum + p.price * (cart[p.name] ?? 0), 0);
  const change = (name: string, by: number) => setCart((c) => ({ ...c, [name]: Math.max(0, (c[name] ?? 0) + by) }));
  return (
    <Screen title="Store" description="Add items and watch the total">
      <Section title="Products">
        {PRODUCTS.map((p) => (
          <View key={p.name} className="gap-3">
            <View className="flex-row items-center gap-2">
              <View className="flex-1"><Text className="font-medium">{p.name}</Text><Text className="text-muted-foreground text-sm">${p.price}</Text></View>
              <Button size="sm" variant="outline" disabled={!cart[p.name]} accessibilityLabel={`Remove ${p.name}`} onPress={() => change(p.name, -1)}><Text>-</Text></Button>
              <Badge variant="secondary"><Text>{cart[p.name] ?? 0}</Text></Badge>
              <Button size="sm" accessibilityLabel={`Add ${p.name}`} onPress={() => change(p.name, 1)}><Text>+</Text></Button>
            </View>
            <Separator />
          </View>
        ))}
        <Text className="text-lg font-semibold">Total: ${total}</Text>
        <Button disabled={total === 0} onPress={() => { toast.show('Order placed', { type: 'success' }); setCart({}); }}><Text>Place order</Text></Button>
      </Section>
      <MediaDemo />
    </Screen>
  );
}
