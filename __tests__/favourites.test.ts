import favouritesReducer, {
  addFavourite,
  removeFavourite,
} from '../src/features/favourites/favouritesSlice';
import { FavouriteItem } from '../src/services/favouriteStorage';

describe('Favourites Reducer', () => {
  const arsenal: FavouriteItem = {
    id: '133604',
    type: 'team',
    title: 'Arsenal',
    subtitle: 'Soccer • English Premier League',
  };

  const premierLeague: FavouriteItem = {
    id: '4328',
    type: 'league',
    title: 'English Premier League',
  };

  it('adds a favourite item', () => {
    const state = favouritesReducer(undefined, addFavourite(arsenal));
    expect(state.items).toHaveLength(1);
    expect(state.items[0].title).toBe('Arsenal');
  });

  it('prevents duplicate favourites with the same id and type', () => {
    let state = favouritesReducer(undefined, addFavourite(arsenal));
    state = favouritesReducer(state, addFavourite(arsenal));
    expect(state.items).toHaveLength(1);
  });

  it('removes a favourite item by id and type', () => {
    let state = favouritesReducer(undefined, addFavourite(arsenal));
    state = favouritesReducer(state, addFavourite(premierLeague));
    state = favouritesReducer(state, removeFavourite({ id: '133604', type: 'team' }));

    expect(state.items).toHaveLength(1);
    expect(state.items[0].id).toBe('4328');
  });
});

