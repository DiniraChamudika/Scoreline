import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  useGetLeagueByIdQuery,
  useGetPlayerByIdQuery,
  useGetTeamByIdQuery,
} from '../../api/sportsApi';
import EmptyView from '../../components/EmptyView';
import ErrorView from '../../components/ErrorView';
import LoadingView from '../../components/LoadingView';
import { useAppDispatch, useAppSelector } from '../../hooks/reduxHooks';
import { HomeStackParamList } from '../../navigation/types';
import { colors } from '../../theme/colors';
import { borderRadius, spacing, TOUCH_TARGET_SIZE } from '../../theme/spacing';
import { typography } from '../../theme/typography';
import { toggleAndPersistFavourite } from '../favourites/favouritesSlice';
import { shareSportItem } from '../sharing/shareService';

type Props = NativeStackScreenProps<HomeStackParamList, 'Details'>;

export default function DetailsScreen({ route }: Props) {
  const { id, type } = route.params;
  const dispatch = useAppDispatch();
  const favourites = useAppSelector((state) => state.favourites.items);

  const teamQuery = useGetTeamByIdQuery(id, { skip: type !== 'team' });
  const leagueQuery = useGetLeagueByIdQuery(id, { skip: type !== 'league' });
  const playerQuery = useGetPlayerByIdQuery(id, { skip: type !== 'player' });

  const activeQuery =
    type === 'team' ? teamQuery : type === 'league' ? leagueQuery : playerQuery;

  const item = activeQuery.data;

  if (activeQuery.isLoading || activeQuery.isFetching) {
    return (
      <View style={styles.screen}>
        <LoadingView message="Loading item details..." />
      </View>
    );
  }

  if (activeQuery.isError) {
    return (
      <View style={styles.screen}>
        <ErrorView
          message="Could not load details for this item."
          onRetry={activeQuery.refetch}
        />
      </View>
    );
  }

  if (!item) {
    return (
      <View style={styles.screen}>
        <EmptyView
          title="Item Not Found"
          message="We couldn't find a matching team, league, or player for this ID."
          iconName="alert-circle"
        />
      </View>
    );
  }

  const isFavourite = favourites.some((fav) => fav.id === item.id && fav.type === item.type);

  const handleToggleFavourite = () => {
    dispatch(
      toggleAndPersistFavourite({
        id: item.id,
        type: item.type,
        title: item.title,
        subtitle: item.subtitle,
        imageUrl: item.imageUrl,
      })
    );
  };

  const handleShare = () => {
    shareSportItem({
      id: item.id,
      type: item.type,
      title: item.title,
    });
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.heroCard}>
        <View style={styles.mediaBox}>
          {item.imageUrl ? (
            <Image source={{ uri: item.imageUrl }} style={styles.image} resizeMode="contain" />
          ) : (
            <Feather name="award" size={48} color={colors.primary} />
          )}
        </View>
        <Text style={styles.typeTag}>{item.type.toUpperCase()}</Text>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.subtitle}>{item.subtitle}</Text>

        <View style={styles.actionsRow}>
          <TouchableOpacity
            style={[styles.actionButton, isFavourite && styles.actionButtonActive]}
            onPress={handleToggleFavourite}
            activeOpacity={0.85}
          >
            <Feather
              name="heart"
              size={18}
              color={isFavourite ? colors.background : colors.primary}
            />
            <Text style={[styles.actionText, isFavourite && styles.actionTextActive]}>
              {isFavourite ? 'Saved' : 'Favourite'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.shareButton} onPress={handleShare} activeOpacity={0.85}>
            <Feather name="share-2" size={18} color={colors.background} />
            <Text style={styles.shareText}>Share</Text>
          </TouchableOpacity>
        </View>
      </View>

      {item.metadata.length > 0 ? (
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Key Information</Text>
          {item.metadata.map((meta) => (
            <View key={meta.label} style={styles.metaRow}>
              <Text style={styles.metaLabel}>{meta.label}</Text>
              <Text style={styles.metaValue}>{meta.value}</Text>
            </View>
          ))}
        </View>
      ) : null}

      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Overview</Text>
        <Text style={styles.description}>{item.description}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.md,
    paddingBottom: spacing.xxl,
    gap: spacing.md,
  },
  heroCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    alignItems: 'center',
  },
  mediaBox: {
    width: 112,
    height: 112,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  image: {
    width: 96,
    height: 96,
  },
  typeTag: {
    ...typography.label,
    color: colors.primary,
  },
  title: {
    ...typography.h1,
    color: colors.textPrimary,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.lg,
    width: '100%',
  },
  actionButton: {
    flex: 1,
    minHeight: TOUCH_TARGET_SIZE,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    borderColor: colors.primary,
    backgroundColor: 'transparent',
  },
  actionButtonActive: {
    backgroundColor: colors.primary,
  },
  actionText: {
    ...typography.bodyBold,
    color: colors.primary,
  },
  actionTextActive: {
    color: colors.background,
  },
  shareButton: {
    flex: 1,
    minHeight: TOUCH_TARGET_SIZE,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.secondary,
  },
  shareText: {
    ...typography.bodyBold,
    color: colors.background,
  },
  sectionCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  metaLabel: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  metaValue: {
    ...typography.bodyBold,
    color: colors.textPrimary,
    flexShrink: 1,
    textAlign: 'right',
    marginLeft: spacing.md,
  },
  description: {
    ...typography.body,
    color: colors.textSecondary,
  },
});

