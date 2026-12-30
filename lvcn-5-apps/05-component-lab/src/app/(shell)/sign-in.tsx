import * as React from 'react';
import { Screen } from '@/components/screen';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Text } from '@/components/ui/text';
import { LoginForm as V1 } from '@/blocks/login-01';
import { LoginForm as V2 } from '@/blocks/login-02';
import { LoginForm as V3 } from '@/blocks/login-03';
import { LoginForm as V4 } from '@/blocks/login-04';

export default function Page() {
  const [tab, setTab] = React.useState('1');
  return (
    <Screen title="Sign in" description="Switch between the lvcn block styles">
      <Tabs value={tab} onValueChange={setTab} className="gap-4">
        <TabsList>
          <TabsTrigger value="1"><Text>Style 1</Text></TabsTrigger>
          <TabsTrigger value="2"><Text>Style 2</Text></TabsTrigger>
          <TabsTrigger value="3"><Text>Style 3</Text></TabsTrigger>
          <TabsTrigger value="4"><Text>Style 4</Text></TabsTrigger>
        </TabsList>
        <TabsContent value="1"><V1 /></TabsContent>
        <TabsContent value="2"><V2 /></TabsContent>
        <TabsContent value="3"><V3 /></TabsContent>
        <TabsContent value="4"><V4 /></TabsContent>
      </Tabs>
    </Screen>
  );
}
