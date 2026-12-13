import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  FavouriteItem,
  loadFavourites,
  saveFavourites,
  SportItemType,
} from '../../services/favouriteStorage';

interface FavouritesState {
  items: FavouriteItem[];
  isLoaded: boolean;
}

const initialState: FavouritesState = {
  items: [],
  isLoaded: false,
};

export const restoreFavourites = createAsyncThunk('favourites/restore', async () => {
  return loadFavourites();
});

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {
    addFavourite(state, action: PayloadAction<FavouriteItem>) {
      const exists = state.items.some(
        (item) => item.id === action.payload.id && item.type === action.payload.type
      );
      if (!exists) {
        state.items.push(action.payload);
      }
    },
    removeFavourite(state, action: PayloadAction<{ id: string; type: SportItemType }>) {
      state.items = state.items.filter(
        (item) => !(item.id === action.payload.id && item.type === action.payload.type)
      );
    },
    toggleFavourite(state, action: PayloadAction<FavouriteItem>) {
      const index = state.items.findIndex(
        (item) => item.id === action.payload.id && item.type === action.payload.type
      );
      if (index >= 0) {
        state.items.splice(index, 1);
      } else {
        state.items.push(action.payload);
      }
    },
  },
  extraReducers: (builder) => {
    builder.addCase(restoreFavourites.fulfilled, (state, action) => {
      state.items = action.payload;
      state.isLoaded = true;
    });
  },
});

export const { addFavourite, removeFavourite, toggleFavourite } = favouritesSlice.actions;

/**
 * Helper thunk that toggles a favourite and persists the updated list to AsyncStorage.
 */
export const toggleAndPersistFavourite =
  (item: FavouriteItem) =>
  async (dispatch: (action: unknown) => void, getState: () => { favourites: FavouritesState }) => {
    dispatch(toggleFavourite(item));
    await saveFavourites(getState().favourites.items);
  };

export default favouritesSlice.reducer;

