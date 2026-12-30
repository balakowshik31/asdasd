import { useRouter } from 'expo-router';
import { Screen, Section } from '@/components/screen';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';

export default function Page() {
  const router = useRouter();
  return (
    <Screen title="Blocks" description="Full screen lvcn blocks">
      <Section title="Open a block">
      <Button variant="outline" onPress={() => router.push('/dashboard-01' as never)}><Text>Dashboard 01</Text></Button>
      <Button variant="outline" onPress={() => router.push('/dashboard-02' as never)}><Text>Dashboard 02</Text></Button>
      <Button variant="outline" onPress={() => router.push('/stats-01' as never)}><Text>Stats 01</Text></Button>
      </Section>
    </Screen>
  );
}
