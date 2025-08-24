import { Redirect, Slot } from 'expo-router';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';

export default function AuthGuard() {
  const { user, loading } = useSelector((state: RootState) => state.auth);

  // if (loading) return <SplashScreen />;
  return user ? <Slot /> : <Redirect href="/(auth)/signin" />;
}
