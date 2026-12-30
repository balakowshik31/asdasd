import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Dashboard01 } from '@/blocks/dashboard-01';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';

export default function Page() {
  const router = useRouter();
  return (
    <SafeAreaView className="bg-background flex-1">
      <View className="px-3 py-2">
        <Button variant="outline" size="sm" className="self-start" onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}>
          <Text>Back</Text>
        </Button>
      </View>
      <Dashboard01 />
    </SafeAreaView>
  );
}
