import * as React from 'react';
import { Pressable, View } from 'react-native';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from '@/components/ui/input-otp';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue, type Option } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Text } from '@/components/ui/text';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/components/ui/sonner';
import { Row, Section } from '@/components/screen';

export function TextFieldsDemo() {
  const [name, setName] = React.useState('');
  const [bio, setBio] = React.useState('');
  const [error, setError] = React.useState(false);
  return (
    <Section title="Input, label and textarea">
      <View className="gap-1.5">
        <Label nativeID="name">Full name</Label>
        <Input aria-labelledby="name" aria-invalid={error} value={name} onChangeText={(v) => { setName(v); setError(false); }} placeholder="Jane Doe" />
        {error ? <Text className="text-destructive text-xs">Enter your name.</Text> : null}
      </View>
      <View className="gap-1.5">
        <Label nativeID="bio">About you</Label>
        <Textarea aria-labelledby="bio" value={bio} onChangeText={setBio} placeholder="A short bio" />
      </View>
      <Button onPress={() => (name.trim() ? toast.show('Saved', { type: 'success' }) : setError(true))}><Text>Submit</Text></Button>
    </Section>
  );
}

export function ChoiceDemo() {
  const [agree, setAgree] = React.useState(false);
  const [alerts, setAlerts] = React.useState(true);
  const [plan, setPlan] = React.useState('free');
  const [country, setCountry] = React.useState<Option>(undefined);
  return (
    <Section title="Checkbox, switch, radio group and select">
      <Row>
        <Checkbox checked={agree} onCheckedChange={setAgree} aria-label="Accept terms" />
        <Pressable onPress={() => setAgree((v) => !v)}><Text>Accept terms</Text></Pressable>
      </Row>
      <Row>
        <Switch checked={alerts} onCheckedChange={setAlerts} aria-label="Email alerts" />
        <Text>Email alerts {alerts ? 'on' : 'off'}</Text>
      </Row>
      <RadioGroup value={plan} onValueChange={setPlan}>
        {['free', 'pro', 'team'].map((p) => (
          <Row key={p}>
            <RadioGroupItem value={p} aria-label={p} />
            <Pressable onPress={() => setPlan(p)}><Text className="capitalize">{p} plan</Text></Pressable>
          </Row>
        ))}
      </RadioGroup>
      <Select value={country} onValueChange={setCountry}>
        <SelectTrigger className="w-full"><SelectValue placeholder="Choose a country" /></SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Countries</SelectLabel>
            <SelectItem value="in" label="India">India</SelectItem>
            <SelectItem value="us" label="United States">United States</SelectItem>
            <SelectItem value="de" label="Germany">Germany</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </Section>
  );
}

export function OtpDemo() {
  const [code, setCode] = React.useState('');
  return (
    <Section title="One-time code">
      <InputOTP value={code} onChangeText={setCode} maxLength={6}>
        <InputOTPGroup>{[0, 1, 2].map((i) => <InputOTPSlot key={i} index={i} />)}</InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>{[3, 4, 5].map((i) => <InputOTPSlot key={i} index={i} />)}</InputOTPGroup>
      </InputOTP>
      <Button disabled={code.length < 6} onPress={() => toast.show('Code verified', { type: 'success' })}><Text>Verify</Text></Button>
    </Section>
  );
}

export function CalendarDemo() {
  const [date, setDate] = React.useState<Date | undefined>(new Date());
  return (
    <Section title="Calendar" description={date ? date.toDateString() : 'Pick a date'}>
      <Calendar value={date} onChange={setDate} />
    </Section>
  );
}
