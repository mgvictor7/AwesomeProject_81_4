import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';


import HomeScreen from './src/HomeScreen';
import User from './src/UserScreen';
import ProfileScreen from './src/ProfileScreen';
import UserScreen from './src/UserScreen';

const Stack = createNativeStackNavigator({
  screens: {
    Home: {
      screen: HomeScreen,
      options: {title: 'Welcome'},
    },
    User: {
      screen: User,
    },
    Profile: {
      screen: ProfileScreen,
    },
  },
});

export default function App() {
  return (
    <NavigationContainer
    >
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerTitleAlign: 'center',
          headerTitleStyle: {
            fontSize: 18,
          },
          headerBackVisible: true,
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
        />

        <Stack.Screen
          name="User"
          component={UserScreen}
        />

        <Stack.Screen
          name="Profile"
          component={ProfileScreen}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}
