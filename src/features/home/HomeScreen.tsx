import React, { useState } from 'react';
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  useGetAllLeaguesQuery,
  useSearchPlayersQuery,
  useSearchTeamsQuery,
} from '../../api/sportsApi';
import EmptyView from '../../components/EmptyView';
import ErrorView from '../../components/ErrorView';
import LoadingView from '../../components/LoadingView';
import SearchBar from '../../components/SearchBar';
import SportCard from '../../components/SportCard';
import { useAppDispatch, useAppSelector } from '../../hooks/reduxHooks';
import { HomeStackParamList } from '../../navigation/types';
import { SportItemType } from '../../services/favouriteStorage';
import { colors } from '../../theme/colors';
import { borderRadius, spacing, TOUCH_TARGET_SIZE } from '../../theme/spacing';
import { typography } from '../../theme/typography';
import { SportItem } from '../../types/sports';
import { logoutUser } from '../auth/authSlice';
import { toggleAndPersistFavourite } from '../favourites/favouritesSlice';

type Props = NativeStackScreenProps<HomeStackParamList, 'Home'>;

const CATEGORIES: Array<{ key: SportItemType; label: string }> = [
  { key: 'team', label: 'Teams' },
  { key: 'league', label: 'Leagues' },
  { key: 'player', label: 'Players' },
];

export default function HomeScreen({ navigation }: Props) {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const favourites = useAppSelector((state) => state.favourites.items);

  const [category, setCategory] = useState<SportItemType>('team');
  const [searchQuery, setSearchQuery] = useState('');

  const teamsQuery = useSearchTeamsQuery(searchQuery, { skip: category !== 'team' });
  const leaguesQuery = useGetAllLeaguesQuery(searchQuery, { skip: category !== 'league' });
  const playersQuery = useSearchPlayersQuery(searchQuery, { skip: category !== 'player' });

  const activeQuery =
    category === 'team' ? teamsQuery : category === 'league' ? leaguesQuery : playersQuery;

  const items: SportItem[] = activeQuery.data ?? [];

  const isFavourite = (id: string, type: SportItemType) =>
    favourites.some((fav) => fav.id === id && fav.type === type);

  const handleToggleFavourite = (item: SportItem) => {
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

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.brandRow}>
          <View style={styles.logoBadge}>
            <Feather name="award" size={20} color={colors.background} />
          </View>
          <View>
            <Text style={styles.title}>Scoreline</Text>
            <Text style={styles.welcome}>
              Welcome, {user ? `${user.firstName} ${user.lastName}` : 'Athlete'}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.logoutButton}
          onPress={() => dispatch(logoutUser())}
          accessibilityLabel="Log out"
        >
          <Feather name="log-out" size={20} color={colors.textSecondary} />
        </TouchableOpacity>
      </View>

      <View style={styles.controls}>
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder={`Search ${category}s...`}
        />

        <View style={styles.tabsRow}>
          {CATEGORIES.map((tab) => {
            const active = category === tab.key;
            return (
              <TouchableOpacity
                key={tab.key}
                style={[styles.tabButton, active && styles.tabButtonActive]}
                onPress={() => setCategory(tab.key)}
                activeOpacity={0.85}
              >
                <Text style={[styles.tabText, active && styles.tabTextActive]}>{tab.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {activeQuery.isLoading || activeQuery.isFetching ? (
        <LoadingView />
      ) : activeQuery.isError ? (
        <ErrorView
          message="Could not fetch sports data. Please check your connection."
          onRetry={activeQuery.refetch}
        />
      ) : items.length === 0 ? (
        <EmptyView />
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => `${item.type}-${item.id}`}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <SportCard
              title={item.title}
              subtitle={item.subtitle}
              imageUrl={item.imageUrl}
              type={item.type}
              isFavourite={isFavourite(item.id, item.type)}
              onPress={() =>
                navigation.navigate('Details', {
                  id: item.id,
                  type: item.type,
                })
              }
              onToggleFavourite={() => handleToggleFavourite(item)}
            />
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    paddingBottom: spacing.sm,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  logoBadge: {
    width: 38,
    height: 38,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    ...typography.h2,
    color: colors.textPrimary,
  },
  welcome: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  logoutButton: {
    minWidth: TOUCH_TARGET_SIZE,
    minHeight: TOUCH_TARGET_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  controls: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
    gap: spacing.sm,
  },
  tabsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  tabButton: {
    flex: 1,
    minHeight: TOUCH_TARGET_SIZE,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  tabText: {
    ...typography.bodyBold,
    color: colors.textSecondary,
  },
  tabTextActive: {
    color: colors.background,
  },
  listContent: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
  },
});

