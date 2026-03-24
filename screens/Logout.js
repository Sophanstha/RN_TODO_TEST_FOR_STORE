import { View, Text, Button, Pressable } from 'react-native'
import React, { useContext } from 'react'
import { AuthContext } from '../Auth/AuthContext'
import AntDesign from '@expo/vector-icons/AntDesign';
import { THeamColor } from '../utils/StyleColor';
const Logout = () => {
    const authContext = useContext(AuthContext);
  return (
    <View>
      <Pressable
      style ={{padding:10,borderRadius:50}}
      title='Logout'
      onPress={()=>authContext.signOut()}
      >
<AntDesign name="logout" size={20} color={THeamColor.headerText} />
      </Pressable>
    </View>
  )
}

export default Logout