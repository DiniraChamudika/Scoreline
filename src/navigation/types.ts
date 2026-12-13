import { NavigatorScreenParams } from '@react-navigation/native';
import { SportItemType } from '../services/favouriteStorage';

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type HomeStackParamList = {
  Home: undefined;
  Details: {
    id: string;
    type: SportItemType;
  };
};

export type MainTabParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList>;
  FavouritesTab: undefined;
};

