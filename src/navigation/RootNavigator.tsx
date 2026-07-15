import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';

import { AboutScreen } from '../screens/AboutScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { MyLooksScreen } from '../screens/MyLooksScreen';
import { colors } from '../theme/theme';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const navTheme = {
  dark: false,
  colors: {
    primary: colors.berry,
    background: colors.cream,
    card: colors.cream,
    text: colors.ink,
    border: colors.hairline,
    notification: colors.berry,
  },
  // RN Navigation v7 requires a `fonts` descriptor on the theme.
  fonts: {
    regular: { fontFamily: 'Nunito_400Regular', fontWeight: '400' as const },
    medium: { fontFamily: 'Nunito_600SemiBold', fontWeight: '600' as const },
    bold: { fontFamily: 'Nunito_700Bold', fontWeight: '700' as const },
    heavy: { fontFamily: 'Nunito_800ExtraBold', fontWeight: '800' as const },
  },
};

export function RootNavigator() {
  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.cream } }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="MyLooks" component={MyLooksScreen} />
        <Stack.Screen name="About" component={AboutScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
