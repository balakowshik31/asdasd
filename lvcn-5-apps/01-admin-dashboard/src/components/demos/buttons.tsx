import * as React from 'react';
import { View } from 'react-native';
import { Bold, Italic, Plus, Trash2, Underline } from 'lucide-react-native';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Spinner } from '@/components/ui/spinner';
import { Text } from '@/components/ui/text';
import { Toggle, ToggleIcon } from '@/components/ui/toggle';
import { ToggleGroup, ToggleGroupIcon, ToggleGroupItem } from '@/components/ui/toggle-group';
import { toast } from '@/components/ui/sonner';
import { Row, Section } from '@/components/screen';

const VARIANTS = ['default', 'secondary', 'outline', 'ghost', 'destructive', 'link'] as const;

export function ButtonDemo() {
  const [loading, setLoading] = React.useState(false);
  React.useEffect(() => {
    if (!loading) return;
    const id = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(id);
  }, [loading]);
  return (
    <Section title="Buttons" description="Every variant, size and state">
      <Row>
        {VARIANTS.map((v) => (
          <Button key={v} variant={v} onPress={() => toast.show(`${v} pressed`, { type: 'success' })}>
            <Text className="capitalize">{v}</Text>
          </Button>
        ))}
      </Row>
      <Row>
        <Button size="sm"><Text>Small</Text></Button>
        <Button><Text>Regular</Text></Button>
        <Button size="lg"><Text>Large</Text></Button>
        <Button size="icon" accessibilityLabel="Add"><Icon as={Plus} size={16} /></Button>
      </Row>
      <Row>
        <Button disabled><Text>Disabled</Text></Button>
        <Button variant="outline"><Icon as={Trash2} size={16} /><Text>With icon</Text></Button>
        <Button disabled={loading} onPress={() => setLoading(true)}>
          {loading ? <Spinner className="text-primary-foreground" /> : null}
          <Text>{loading ? 'Saving' : 'Save changes'}</Text>
        </Button>
      </Row>
      <View className="w-full"><Button className="w-full"><Text>Full width</Text></Button></View>
    </Section>
  );
}

export function ToggleDemo() {
  const [bold, setBold] = React.useState(false);
  const [marks, setMarks] = React.useState<string[]>(['italic']);
  return (
    <Section title="Toggle and toggle group">
      <Row>
        <Toggle pressed={bold} onPressedChange={setBold} variant="outline" aria-label="Bold"><ToggleIcon as={Bold} /></Toggle>
        <ToggleGroup type="multiple" value={marks} onValueChange={setMarks} variant="outline">
          <ToggleGroupItem isFirst value="bold" aria-label="Bold"><ToggleGroupIcon as={Bold} /></ToggleGroupItem>
          <ToggleGroupItem value="italic" aria-label="Italic"><ToggleGroupIcon as={Italic} /></ToggleGroupItem>
          <ToggleGroupItem isLast value="underline" aria-label="Underline"><ToggleGroupIcon as={Underline} /></ToggleGroupItem>
        </ToggleGroup>
      </Row>
    </Section>
  );
}
