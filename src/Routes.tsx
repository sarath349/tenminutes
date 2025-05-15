// Routes.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import OnBoarding from './onBoarding/OnBoarding';
import Home from './home/Home';
import { enableScreens } from 'react-native-screens';
import Profile from './profile/Profile';
import CatagoryList from './catagoryList/CatagoryList';
import CartLineItems from './cart/CartLineItems';
import Login from './login/Login';
import LocationMapScreen from './location/LocationMapScreen';
import Catagories from './catagories/Catagories';
import HomeScreen from './home/Home';

// ✅ Call this at the top-level, outside the component
enableScreens();

export type RootStackParamList = {
  OnBoarding: undefined;
  Home: undefined;
  LocationMapScreen: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const Routes = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="OnBoarding" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="OnBoarding" component={OnBoarding} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name= "Profile" component={Profile} />
        <Stack.Screen name= "CatagoryList" component={CatagoryList} />
        <Stack.Screen name= "CartLineItems" component={CartLineItems} />
        <Stack.Screen name= "Login" component={Login}/>
        <Stack.Screen name="LocationMapScreen" component={LocationMapScreen}/>
        <Stack.Screen name="Catagories" component={Catagories}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Routes;
