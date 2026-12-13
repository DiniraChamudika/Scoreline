import React, { useEffect } from 'react';
import { Linking } from 'react-native';
import { NavigationContainer, createNavigationContainerRef } from '@react-navigation/native';
import LoadingView from '../components/LoadingView';
import { restoreAuthSession, setPendingDeepLink } from '../features/auth/authSlice';
import { restoreFavourites } from '../features/favourites/favouritesSlice';
import { parseDeepLink } from '../features/sharing/shareService';
import { useAppDispatch, useAppSelector } from '../hooks/reduxHooks';
import AuthNavigator from './AuthNavigator';
import { linkingConfig } from './linking';
import MainTabNavigator from './MainTabNavigator';
import { MainTabParamList } from './types';

export const navigationRef = createNavigationContainerRef<MainTabParamList>();

export default function RootNavigator() {
  const dispatch = useAppDispatch();
  const { isAuthenticated, isRestoring, pendingDeepLink } = useAppSelector((state) => state.auth);

  useEffect(() => {
    dispatch(restoreAuthSession());
    dispatch(restoreFavourites());
  }, [dispatch]);

  useEffect(() => {
    const handleIncomingUrl = (url: string | null | undefined) => {
      if (!url) return;
      const parsed = parseDeepLink(url);
      if (!parsed) return;

      if (isAuthenticated && navigationRef.isReady()) {
        navigationRef.navigate('HomeTab', {
          screen: 'Details',
          params: { id: parsed.id, type: parsed.type },
        });
      } else {
        dispatch(setPendingDeepLink(parsed));
      }
    };

    Linking.getInitialURL().then(handleIncomingUrl);
    const subscription = Linking.addEventListener('url', ({ url }) => handleIncomingUrl(url));
    return () => subscription.remove();
  }, [dispatch, isAuthenticated]);

  useEffect(() => {
    if (isAuthenticated && pendingDeepLink && navigationRef.isReady()) {
      navigationRef.navigate('HomeTab', {
        screen: 'Details',
        params: { id: pendingDeepLink.id, type: pendingDeepLink.type },
      });
      dispatch(setPendingDeepLink(null));
    }
  }, [dispatch, isAuthenticated, pendingDeepLink]);

  if (isRestoring) {
    return <LoadingView message="Restoring session..." />;
  }

  return (
    <NavigationContainer ref={navigationRef} linking={isAuthenticated ? linkingConfig : undefined}>
      {isAuthenticated ? <MainTabNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
}

