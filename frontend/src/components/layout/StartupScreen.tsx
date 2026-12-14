import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

import { Text } from '@/components/ui/Text';
import { BRAND } from '@/config/brand';
import { usePalette } from '@/features/accessibility/hooks/use-palette';

/** Most starts finish well before this; past it, say why the wait is longer. */
const SLOW_START_MS = 4_000;

export function StartupScreen() {
  const palette = usePalette();
  const [isSlow, setIsSlow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsSlow(true), SLOW_START_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View className="flex-1 items-center justify-center gap-5 bg-canvas px-[8%]">
      <Text variant="title">{BRAND.NAME}</Text>
      <ActivityIndicator color={palette.primary} />
      {isSlow && (
        <Animated.View entering={FadeIn.duration(400)} className="max-w-md">
          <Text variant="caption" className="text-center">
            Getting your account ready. The first load after a quiet spell can take up to a minute.
          </Text>
        </Animated.View>
      )}
    </View>
  );
}
