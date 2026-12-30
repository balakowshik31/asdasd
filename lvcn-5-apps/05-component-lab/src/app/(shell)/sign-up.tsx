import * as React from 'react';
import { Screen } from '@/components/screen';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Text } from '@/components/ui/text';
import { SignupForm as V1 } from '@/blocks/signup-01';
import { SignupForm as V2 } from '@/blocks/signup-02';
import { SignupForm as V3 } from '@/blocks/signup-03';

export default function Page() {
  const [tab, setTab] = React.useState('1');
  return (
    <Screen title="Sign up" description="Switch between the lvcn block styles">
      <Tabs value={tab} onValueChange={setTab} className="gap-4">
        <TabsList>
          <TabsTrigger value="1"><Text>Style 1</Text></TabsTrigger>
          <TabsTrigger value="2"><Text>Style 2</Text></TabsTrigger>
          <TabsTrigger value="3"><Text>Style 3</Text></TabsTrigger>
        </TabsList>
        <TabsContent value="1"><V1 /></TabsContent>
        <TabsContent value="2"><V2 /></TabsContent>
        <TabsContent value="3"><V3 /></TabsContent>
      </Tabs>
    </Screen>
  );
}
