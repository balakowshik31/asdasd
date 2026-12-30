import * as React from 'react';
import { View } from 'react-native';
import { AlertCircle, Info } from 'lucide-react-native';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { NativeOnlyAnimatedView } from '@/components/ui/native-only-animated-view';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { Spinner } from '@/components/ui/spinner';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Text } from '@/components/ui/text';
import { Row, Section } from '@/components/screen';

export function FeedbackDemo() {
  const [value, setValue] = React.useState(40);
  return (
    <Section title="Alert, progress, spinner and skeleton">
      <Alert icon={Info}><AlertTitle>Heads up</AlertTitle><AlertDescription>Your workspace is ready.</AlertDescription></Alert>
      <Alert icon={AlertCircle} variant="destructive"><AlertTitle>Payment failed</AlertTitle><AlertDescription>Check your card details.</AlertDescription></Alert>
      <Progress value={value} />
      <Row>
        <Button variant="outline" size="sm" onPress={() => setValue((v) => Math.max(0, v - 20))}><Text>Less</Text></Button>
        <Button variant="outline" size="sm" onPress={() => setValue((v) => Math.min(100, v + 20))}><Text>More</Text></Button>
        <Text className="text-muted-foreground">{value}%</Text>
        <Spinner />
      </Row>
      <Row>
        <Skeleton className="size-10 rounded-full" />
        <View className="flex-1 gap-2"><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-2/3" /></View>
      </Row>
    </Section>
  );
}

export function IdentityDemo() {
  return (
    <Section title="Avatar, badge and separator">
      <Row>
        <Avatar alt="Expo"><AvatarImage source={require('@/../assets/images/icon.png')} /><AvatarFallback><Text>EX</Text></AvatarFallback></Avatar>
        <Avatar alt="Ravi"><AvatarFallback><Text>RA</Text></AvatarFallback></Avatar>
      </Row>
      <Separator />
      <Row>
        <Badge><Text>Default</Text></Badge>
        <Badge variant="secondary"><Text>Secondary</Text></Badge>
        <Badge variant="outline"><Text>Outline</Text></Badge>
        <Badge variant="destructive"><Text>Destructive</Text></Badge>
      </Row>
    </Section>
  );
}

export function DisclosureDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <Section title="Accordion, collapsible and tabs">
      <Accordion type="single" collapsible>
        <AccordionItem value="a"><AccordionTrigger><Text>Is it accessible?</Text></AccordionTrigger><AccordionContent><Text>Yes. It uses accessible primitives.</Text></AccordionContent></AccordionItem>
        <AccordionItem value="b"><AccordionTrigger><Text>Is it styled?</Text></AccordionTrigger><AccordionContent><Text>Yes, with NativeWind.</Text></AccordionContent></AccordionItem>
      </Accordion>
      <Collapsible open={open} onOpenChange={setOpen} className="gap-2">
        <CollapsibleTrigger asChild><Button variant="outline"><Text>{open ? 'Hide details' : 'Show details'}</Text></Button></CollapsibleTrigger>
        <CollapsibleContent>
          <NativeOnlyAnimatedView><Text className="text-muted-foreground">Order 1042 ships on Monday.</Text></NativeOnlyAnimatedView>
        </CollapsibleContent>
      </Collapsible>
      <TabsDemo />
    </Section>
  );
}

function TabsDemo() {
  const [tab, setTab] = React.useState('day');
  return (
    <Tabs value={tab} onValueChange={setTab}>
      <TabsList>
        {['day', 'week', 'month'].map((t) => <TabsTrigger key={t} value={t}><Text className="capitalize">{t}</Text></TabsTrigger>)}
      </TabsList>
      {['day', 'week', 'month'].map((t) => <TabsContent key={t} value={t}><Text>Showing this {t}.</Text></TabsContent>)}
    </Tabs>
  );
}

const SLIDES = ['Headphones', 'Smart watch', 'Backpack'];

export function MediaDemo() {
  return (
    <Section title="Carousel, aspect ratio and card">
      <Carousel>
        <CarouselContent
          data={SLIDES}
          renderItem={({ item }) => (
            <CarouselItem>
              <AspectRatio ratio={16 / 9}>
                <View className="bg-muted h-full w-full items-center justify-center rounded-lg"><Text className="text-lg font-semibold">{item}</Text></View>
              </AspectRatio>
            </CarouselItem>
          )}
        />
        <Row><CarouselPrevious /><CarouselNext /></Row>
      </Carousel>
      <Card>
        <CardHeader><CardTitle>Pro plan</CardTitle><CardDescription>Billed monthly</CardDescription></CardHeader>
        <CardContent><Text className="text-2xl font-bold">$12</Text></CardContent>
        <CardFooter><Button className="flex-1"><Text>Upgrade</Text></Button></CardFooter>
      </Card>
    </Section>
  );
}
