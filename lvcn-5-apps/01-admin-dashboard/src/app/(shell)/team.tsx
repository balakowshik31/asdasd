import * as React from 'react';
import { View } from 'react-native';
import { MoreHorizontal } from 'lucide-react-native';
import { Screen, Section } from '@/components/screen';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Icon } from '@/components/ui/icon';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Text } from '@/components/ui/text';
import { toast } from '@/components/ui/sonner';
import { DialogDemo } from '@/components/demos/overlays';

const PEOPLE = [
  { name: 'Asha Rao', role: 'Admin' },
  { name: 'Kiran Kumar', role: 'Editor' },
  { name: 'Meena Das', role: 'Viewer' },
  { name: 'John Paul', role: 'Editor' },
];

export default function Page() {
  const [people, setPeople] = React.useState(PEOPLE);
  const [q, setQ] = React.useState('');
  const shown = people.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <Screen title="Team" description="Search, remove and restore members">
      <Section title="Members">
        <Input placeholder="Search members" accessibilityLabel="Search members" value={q} onChangeText={setQ} />
        {shown.map((p) => (
          <View key={p.name} className="gap-3">
            <View className="flex-row items-center gap-3">
              <Avatar alt={p.name}><AvatarFallback><Text className="text-xs">{p.name.slice(0, 2).toUpperCase()}</Text></AvatarFallback></Avatar>
              <Text className="flex-1">{p.name}</Text>
              <Badge variant="secondary"><Text>{p.role}</Text></Badge>
              <DropdownMenu>
                <DropdownMenuTrigger asChild><Button variant="ghost" size="icon" accessibilityLabel={`Actions for ${p.name}`}><Icon as={MoreHorizontal} size={16} /></Button></DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem onPress={() => toast.show(`Message sent to ${p.name}`, { type: 'success' })}><Text>Message</Text></DropdownMenuItem>
                  <DropdownMenuItem variant="destructive" onPress={() => setPeople((all) => all.filter((x) => x.name !== p.name))}><Text>Remove</Text></DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </View>
            <Separator />
          </View>
        ))}
        {shown.length === 0 ? <Text className="text-muted-foreground">No members match.</Text> : null}
        <Button variant="outline" onPress={() => { setPeople(PEOPLE); setQ(''); }}><Text>Restore list</Text></Button>
      </Section>
      <DialogDemo />
    </Screen>
  );
}
