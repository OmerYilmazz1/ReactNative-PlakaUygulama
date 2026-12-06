import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { Picker } from "@react-native-picker/picker";
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { NavigationProps } from '../components/NavigationProps';
import type { Data } from './Home';

type ActionProp = NativeStackScreenProps<NavigationProps,  'Action'>

const Action = ({route} : ActionProp) => {

    const [seciliPlaka, setPlaka] = useState<number>(1);
    const [bulunanSehir, setBulunanSehir] = useState<Data | null>(null);

    const sehirBul = () => {
        const sehir = route.params.sehirler.find((item) => Number(item.id) === seciliPlaka);
        setBulunanSehir(sehir ?? null);
    };

  return (
    <View style={{flex : 1 , alignItems : 'center'}}>
      <View style={{backgroundColor : '#fca311' , width:'100%' , height :50 , borderBottomLeftRadius : 100 , borderBottomRightRadius : 100}}></View>

      <View style = {{width : '90%' , backgroundColor : '#e5e5e5' , marginTop : 100 , height : 300 , borderRadius : 50 , alignItems : 'center' , padding : 20 , gap : 15}}>
        <Text style={{fontSize : 23 , fontWeight : '500'}}>Plaka Arayınız ...</Text>
        <FontAwesome name="arrow-circle-down" size={24} color="black" />

        <Picker<number> selectedValue={seciliPlaka} onValueChange={(value) => setPlaka(value)} style={{width : 200 , height : 70 , backgroundColor : '#f1f2f6'}}>
            {Array.from({ length: 81 }, (_, index) => index + 1).map((plaka) => (
              <Picker.Item key={plaka} label={String(plaka)} value={plaka} />
            ))}
        </Picker>
        <TouchableOpacity onPress={sehirBul}>
            <View style={{backgroundColor : '#fca311' , width : 200 ,height :40, justifyContent:'center', alignItems : 'center', borderRadius : 100}}>
             <Text style={{color : '#ffffff' , fontSize : 18 , fontWeight : 'bold'}}>BUL</Text>
            </View>
        </TouchableOpacity>
        {bulunanSehir && (
          <View style={{width: 200}}>
            <Text style={{fontSize: 22}}>Şehir: {bulunanSehir.name}</Text>
            <Text style={{fontSize: 22}}>Nüfus: {bulunanSehir.population.toLocaleString('tr-TR')}</Text>
          </View>
        )}
      </View>
    </View>
  )
}

export default Action

const styles = StyleSheet.create({})