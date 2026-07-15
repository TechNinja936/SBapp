/**
 * About / For Grown-Ups — credits the research approach, states the no-data
 * position plainly, and holds a spot for the privacy-policy link both app stores
 * require (even for a no-data app).
 */

import React from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '../components/ui';
import type { ScreenProps } from '../navigation/types';
import { colors, fonts, radii, softShadow, spacing } from '../theme/theme';

// TODO: replace with the real hosted privacy-policy URL before store submission.
const PRIVACY_POLICY_URL = '';

export function AboutScreen({ navigation }: ScreenProps<'About'>) {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + spacing.md, paddingBottom: insets.bottom + spacing.xxl }]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} accessibilityRole="button" hitSlop={12}>
          <Text style={styles.back}>‹ Back</Text>
        </Pressable>
        <Text style={styles.title}>For Grown-Ups</Text>
        <View style={{ width: 54 }} />
      </View>

      <Section title="About this app">
        <Text style={styles.body}>
          Gabby's Style Studio is a dress-up and coloring app celebrating Black American girls'
          hairstyles and fashion across six eras of history. Kids pick a decade, style a character,
          color everything in, and learn a short, real history fact about each style.
        </Text>
      </Section>

      <Section title="How the history was made">
        <Text style={styles.body}>
          Every "Story Behind the Style" is grounded in real historical research and written for
          kids. We don't invent or embellish history — if a fact isn't well supported, it isn't in
          the app.
        </Text>
      </Section>

      <Section title="Your child's privacy">
        <Text style={styles.body}>
          This app collects <Text style={styles.bold}>zero personal data</Text>. There are no
          accounts, no ads, no analytics that track or fingerprint anyone, and nothing is uploaded.
          Saved looks live only on this device.
        </Text>
      </Section>

      <Section title="Privacy policy">
        {PRIVACY_POLICY_URL ? (
          <Button
            label="Read our privacy policy"
            variant="ghost"
            onPress={() => Linking.openURL(PRIVACY_POLICY_URL)}
          />
        ) : (
          <Text style={styles.bodyMuted}>
            A full privacy policy link will appear here before the app is published.
          </Text>
        )}
      </Section>

      <Text style={styles.credit}>Made with love for Gabby 💛</Text>
    </ScrollView>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{title}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  content: { paddingHorizontal: spacing.lg, gap: spacing.md },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: spacing.xs },
  back: { fontFamily: fonts.bodyBold, fontSize: 16, color: colors.berry, width: 54 },
  title: { fontFamily: fonts.display, fontSize: 22, color: colors.ink },

  card: { backgroundColor: colors.paper, borderRadius: radii.lg, padding: spacing.lg, ...softShadow },
  cardTitle: { fontFamily: fonts.display, fontSize: 17, color: colors.berry, marginBottom: spacing.sm },
  body: { fontFamily: fonts.body, fontSize: 14, lineHeight: 22, color: colors.inkSoft },
  bodyMuted: { fontFamily: fonts.body, fontSize: 14, lineHeight: 22, color: colors.inkMuted, fontStyle: 'italic' },
  bold: { fontFamily: fonts.bodyBold, color: colors.ink },

  credit: { fontFamily: fonts.displayMed, fontSize: 15, color: colors.inkMuted, textAlign: 'center', marginTop: spacing.lg },
});
