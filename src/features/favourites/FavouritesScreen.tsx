import React from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import EmptyView from '../../components/EmptyView';
import SportCard from '../../components/SportCard';
import { useAppDispatch, useAppSelector } from '../../hooks/reduxHooks';
import { MainTabParamList } from '../../navigation/types';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';
import { toggleAndPersistFavourite } from './favouritesSlice';

export default function FavouritesScreen() {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NativeStackNavigationProp<MainTabParamList>>();
  const favourites = useAppSelector((state) => state.favourites.items);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Favourites</Text>
        <Text style={styles.count}>{favourites.length} saved</Text>
      </View>

      {favourites.length === 0 ? (
        <EmptyView
          title="No Favourites Yet"
          message="Tap the heart icon on any team, league, or player to save it here."
          iconName="heart"
        />
      ) : (
        <FlatList
          data={favourites}
          keyExtractor={(item) => `${item.type}-${item.id}`}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <SportCard
              title={item.title}
              subtitle={item.subtitle}
              imageUrl={item.imageUrl}
              type={item.type}
              isFavourite
              onPress={() =>
                navigation.navigate('HomeTab', {
                  screen: 'Details',
                  params: { id: item.id, type: item.type },
                })
              }
              onToggleFavourite={() => dispatch(toggleAndPersistFavourite(item))}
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
    alignItems: 'baseline',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  title: {
    ...typography.h1,
    color: colors.textPrimary,
  },
  count: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  listContent: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
  },
});

