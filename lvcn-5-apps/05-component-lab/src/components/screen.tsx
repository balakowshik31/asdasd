import * as React from 'react';
import { ScrollView, View } from 'react-native';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Text } from '@/components/ui/text';

export function Screen({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <ScrollView className="bg-background flex-1" keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 16, paddingBottom: 48 }}>
      <View className="w-full max-w-3xl gap-4 self-center">
        <View className="gap-1">
          <Text className="text-2xl font-bold" role="heading">{title}</Text>
          {description ? <Text className="text-muted-foreground text-sm">{description}</Text> : null}
        </View>
        {children}
      </View>
    </ScrollView>
  );
}

export function Section({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description ? <CardDescription>{description}</CardDescription> : null}
      </CardHeader>
      <CardContent className="gap-3">{children}</CardContent>
    </Card>
  );
}

export function Row({ children }: { children: React.ReactNode }) {
  return <View className="flex-row flex-wrap items-center gap-3">{children}</View>;
}
