import * as React from 'react';
import { View } from 'react-native';
import { Screen, Section } from '@/components/screen';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Text } from '@/components/ui/text';

export default function Page() {
  const [messages, setMessages] = React.useState([
    { me: false, text: 'Did the build pass?' },
    { me: true, text: 'Checking it now.' },
  ]);
  const [draft, setDraft] = React.useState('');
  const send = () => {
    if (!draft.trim()) return;
    setMessages((m) => [...m, { me: true, text: draft.trim() }]);
    setDraft('');
  };
  return (
    <Screen title="Inbox" description="Send a message">
      <Section title="Design team">
        {messages.map((m, i) => (
          <View key={i} className={m.me ? 'flex-row justify-end gap-2' : 'flex-row gap-2'}>
            {!m.me && <Avatar alt="Asha"><AvatarFallback><Text className="text-xs">AR</Text></AvatarFallback></Avatar>}
            <View className={m.me ? 'bg-primary max-w-[80%] rounded-lg px-3 py-2' : 'bg-muted max-w-[80%] rounded-lg px-3 py-2'}>
              <Text className={m.me ? 'text-primary-foreground' : 'text-foreground'}>{m.text}</Text>
            </View>
          </View>
        ))}
        <View className="flex-row gap-2">
          <Input className="flex-1" placeholder="Message" accessibilityLabel="Message" value={draft} onChangeText={setDraft} onSubmitEditing={send} />
          <Button onPress={send}><Text>Send</Text></Button>
        </View>
      </Section>
    </Screen>
  );
}
