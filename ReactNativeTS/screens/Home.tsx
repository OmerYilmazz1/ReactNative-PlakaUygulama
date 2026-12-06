import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import FontAwesome from '@expo/vector-icons/FontAwesome';
import type { NavigationProps } from '../components/NavigationProps';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export interface Data{
    id:number,
    name:string
    population : number
}

type Sehir = Data[]


const Home = () => {

    const {navigate} = useNavigation<NativeStackNavigationProp<NavigationProps,'Home'>>();

    const [loading , setLoading] = useState<boolean>(false);

    const VeriGetir = async(): Promise<Sehir> => {
        try{
            setLoading(true);
            const response = await fetch('https://api.turkiyeapi.dev/v1/provinces?limit=81');
            if(!response.ok){
                throw new Error("Veriler Çekilemedi");
            }
            const json = await response.json()
            return json.data as Sehir
        }
        finally{
            setLoading(false);
        }
    }

    const handleGit = async () => {
        if (loading) return;

        try {
            const sehirler = await VeriGetir();
            navigate('Action', {sehirler});
        } catch (error) {
            console.error(error);
        }
    };

  return (
    <View style={{flex : 1 , alignItems : 'center'}}>
      <View style={{backgroundColor : '#fca311' , width:'100%' , height :50 , borderBottomLeftRadius : 100 , borderBottomRightRadius : 100}}></View>


      <View style={{backgroundColor : '#e5e5e5' , width : '90%' , height : 200 , marginTop : 200 , borderRadius : 50 , alignItems : 'center' , padding : 30 , gap : 20}}>
        <Text style = {{fontSize : 24 ,fontWeight : 'bold'}}>Hoşgeldiniz</Text>

        <View style={{width : '100%' , justifyContent : 'center' , alignItems : 'center' , gap : 10}}>
            <Text style={{fontSize : 17}}>Plaka Aramaya Gitmek İçin Tıklayınız</Text>
            <FontAwesome name="arrow-circle-down" size={24} color="black" />
            <TouchableOpacity onPress={handleGit} disabled={loading}>
             <View style={{width : 250,height : 40 ,backgroundColor:'#fca311' , justifyContent : 'center' , alignItems : 'center' , borderRadius : 100}}>
                <Text style={{color : '#ffffff' , fontWeight : 'bold' , fontSize : 17}}>
                    {loading ? <ActivityIndicator size={'large'} color={'#ffffff'}/> : "GİT"}
                </Text>
             </View>
            </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}

export default Home

const styles = StyleSheet.create({})