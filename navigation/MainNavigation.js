import { createStackNavigator } from '@react-navigation/stack';
import { Routes } from './Routes';
import Home from './screens/Home/Home';
const Stack = createStackNavigator();

export default function MainNavigation() {
  return (
    <Stack.Navigator>
      <Stack.Screen name={Routes.Home} component={Home} />
    </Stack.Navigator>
  );
}
