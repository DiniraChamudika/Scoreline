import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { borderRadius, spacing, TOUCH_TARGET_SIZE } from '../theme/spacing';
import { typography } from '../theme/typography';
import { SportItemType } from '../services/favouriteStorage';

interface SportCardProps {
  title: string;
  subtitle?: string;
  imageUrl?: string;
  type: SportItemType;
  isFavourite: boolean;
  onPress: () => void;
  onToggleFavourite: () => void;
}

const FALLBACK_ICON: Record<SportItemType, keyof typeof Feather.glyphMap> = {
  team: 'shield',
  league: 'award',
  player: 'user',
};

export default function SportCard({
  title,
  subtitle,
  imageUrl,
  type,
  isFavourite,
  onPress,
  onToggleFavourite,
}: SportCardProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <View style={styles.mediaBox}>
        {imageUrl ? (
          <Image source={{ uri: imageUrl }} style={styles.image} resizeMode="contain" />
        ) : (
          <Feather name={FALLBACK_ICON[type]} size={26} color={colors.primary} />
        )}
      </View>

      <View style={styles.content}>
        <Text style={styles.typeTag}>{type.toUpperCase()}</Text>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        {subtitle ? (
          <Text style={styles.subtitle} numberOfLines={2}>
            {subtitle}
          </Text>
        ) : null}
      </View>

      <TouchableOpacity
        style={styles.favButton}
        onPress={onToggleFavourite}
        accessibilityLabel={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
      >
        <Feather
          name="heart"
          size={20}
          color={isFavourite ? colors.secondary : colors.textMuted}
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  mediaBox: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
    overflow: 'hidden',
  },
  image: {
    width: 48,
    height: 48,
  },
  content: {
    flex: 1,
    marginRight: spacing.sm,
  },
  typeTag: {
    ...typography.label,
    color: colors.primary,
    marginBottom: 2,
  },
  title: {
    ...typography.h3,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },
  favButton: {
    minWidth: TOUCH_TARGET_SIZE,
    minHeight: TOUCH_TARGET_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

