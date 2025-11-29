import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button } from 'react-native';
import CatagoriesScreen from './screens/CategoriesScreen';
import {NavigationContainer} from '@react-navigation/native'
import {createNativeStackNavigator} from '@react-navigation/native-stack'
import * as SystemUI from 'expo-system-ui';
import MealsOverviewScreen from './screens/MealsOverviewScreen';
import MealDetailScreen from './screens/MealDetailScreen';
import LandingScreen from './screens/LandingScreen'
const Stack = createNativeStackNavigator();

export default function App() {
  SystemUI.setBackgroundColorAsync("#000000ff");
  return (
    <>
    <StatusBar style = 'dark'/>
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Landing"
        screenOptions={{
          headerStyle: {backgroundColor: '#ccccccff'} ,
          headerTintColor: 'black',
          contentStyle: {backgroundColor: '#ccccccff'}
        }}
      >
         <Stack.Screen name="Landing" component={LandingScreen} options={{ headerShown: false }} />
        <Stack.Screen name = "MealsCategories" component = {CatagoriesScreen} options={{title: 'Cars Categories' }} />
        <Stack.Screen name = "MealsOverview" component = {MealsOverviewScreen} 
           //options={({route, navigation}) => {
          //const catId = route.params.categoryId
          //return{
          //title: catId
          //}
        //}}
        />
        <Stack.Screen name='CarDetail' component={MealDetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
  },
});
