// Renders an Arabic ayah as a wrapping flex row of individual word
// Texts, so we can highlight the currently-recited word in gold.
//
// Right-to-left ordering is preserved by setting writingDirection on
// each word and reversing the visual flow via flexDirection 'row-reverse'.

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, radius } from '../theme';

interface Props {
  arabicText: string;
  fontSize: number;
  activeIndex: number;       // -1 when nothing is playing
}

export default function AyahWords({ arabicText, fontSize, activeIndex }: Props) {
  // Split on whitespace; Quran text often has multiple spaces — collapse them.
  const words = (arabicText || '').trim().split(/\s+/);

  return (
    <View style={styles.row}>
      {words.map((w, i) => {
        const active = i === activeIndex;
        return (
          <View
            key={i}
            style={[
              styles.wordWrap,
              active && styles.wordWrapActive,
            ]}
          >
            <Text
              style={[
                styles.word,
                { fontSize },
                active && styles.wordActive,
              ]}
            >
              {w}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row-reverse',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  wordWrap: {
    paddingHorizontal: 4, paddingVertical: 2,
    borderRadius: radius.sm,
    marginHorizontal: 1, marginVertical: 1,
  },
  wordWrapActive: { backgroundColor: colors.gold + '33' },
  word: {
    color: colors.textArabic,
    lineHeight: undefined,    // let RN compute
  },
  wordActive: { color: colors.gold, fontWeight: '700' },
});
