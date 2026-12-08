import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Login from './telas/login';

export default function App() {
  return (
    <SafeAreaProvider>
      <Login />
      <StatusBar style="dark" />
    </SafeAreaProvider>
  );
}
