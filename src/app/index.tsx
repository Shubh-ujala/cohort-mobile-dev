import { Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import AntDesign from '@expo/vector-icons/AntDesign';
import EvilIcons from '@expo/vector-icons/EvilIcons';
import Entypo from '@expo/vector-icons/Entypo';
const index = () => {
  return (
    <View style={{flex: 1 , padding: 20}}>
      <View style={{marginVertical: 50}}>
        <Image source={require('@/assets/images/logo.png')} style={{width: 50, height: 50, alignSelf: 'center'}} />
        <Text style={{fontSize: 30, textAlign: 'center', fontWeight: 'bold'}}>Sign In</Text>
        <Text style={{textAlign: 'center', color: 'gray'}}>Let's experience the joy of telecare AI.</Text>

      </View>
      <View style={{marginBottom: 20}}>
        <Text style={{fontWeight: 'bold'}}>Email Address</Text>
      <TextInput placeholder='elementry221b@gmail.com' style={styles.input} />

      <Text style={{fontWeight: 'bold'}}>Password</Text>
      <TextInput placeholder='Enter your password...' style={styles.input} />

      <Pressable style={[styles.button, {flexDirection: 'row', justifyContent: 'center', alignItems: 'center',gap:10}]} >
        <Text style={{color:'white'}}>Sign In</Text>
        <AntDesign name="arrow-right" size={20} color="white" />
        
      </Pressable>
      </View>
      <View style={{marginVertical: 20 , padding: 20}}>
        <View style={{flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 20}}>
        <View style={styles.icons}>
          <EvilIcons name="sc-facebook" size={30} color="black" />  
        </View>
       <View style={styles.icons}> <AntDesign name="google" size={24} color="black" /></View>
        <View style={styles.icons}>
          <Entypo name="instagram" size={24} color="black" />
        </View>

      </View>

      </View>
      <View> 
        <Text style={{textAlign: 'center', color: 'gray'}}>Don't have an account?<Text style={{color: '#85CC17', textDecorationLine: 'underline'}}> Sign up</Text></Text>
        <Text style={{textAlign: 'center', color: '#85CC17', textDecorationLine: 'underline'}}>Forgot your password?</Text>
      </View>
      
    </View>
  )
}

export default index

const styles = StyleSheet.create({
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 5,
    marginVertical: 10,
    padding: 10
  },
  button: {
    alignItems: 'center',
    backgroundColor: '#85CC17',
    padding: 10,
    borderRadius: 10
  },
  icons:{padding: 10, borderBlockColor: 'gray',borderColor: 'gray', borderWidth: 1, borderRadius: 10}
})