import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from '../screens/Home';
import Action from '../screens/Action';
import type { NavigationProps } from './NavigationProps';

const Stack = createNativeStackNavigator<NavigationProps>();


const Navigator = () => {

    return (
    <Stack.Navigator>
        <Stack.Screen name='Home' component={Home} options={{
            headerStyle:{
                backgroundColor : '#fca311',
            },
            headerShadowVisible : false,
            headerTitleStyle : {
                color : '#ffffff',
                fontSize : 24,
                fontWeight : 'bold'
            },
            title : 'AnaSayfa',
            headerTitleAlign : 'center'
        }}/>
        <Stack.Screen name='Action' component={Action} options={{
            headerStyle:{
                backgroundColor : '#fca311',
                
            },
            headerShadowVisible : false,
            headerTitleStyle : {
                color : '#ffffff',
                fontSize : 24,
                fontWeight : 'bold'
            },
            title : 'Plaka Uygulama',
            headerTitleAlign : 'center',
            headerTintColor : '#ffffff'
        }}/>
    </Stack.Navigator>
  )
}

export default Navigator