import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import SignInScreen from './SignInScreen';
import HomeScreen from './HomeScreen';

const Stack = createNativeStackNavigator();

export default function App() {

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="SignIn">

        <Stack.Screen
          name="SignIn"
          component={SignInScreen}
          options={{ headerShown:false }}
        />

        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title:"Trang chủ" }}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}