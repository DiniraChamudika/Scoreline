import { LinkingOptions } from '@react-navigation/native';
import { APP_CONFIG } from '../../app/config/appConfig';
import { MainTabParamList } from './types';

export const linkingConfig: LinkingOptions<MainTabParamList> = {
  prefixes: [APP_CONFIG.deepLinkPrefix],
  config: {
    screens: {
      HomeTab: {
        screens: {
          Home: 'home',
          Details: 'item/:type/:id',
        },
      },
      FavouritesTab: 'favourites',
    },
  },
};

