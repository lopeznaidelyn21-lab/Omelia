import { router } from "expo-router"
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native"

export default function HomeClientView(){

  return(

    <View style={styles.container}>

      <Image
        source={require("../../../../../assets/logo.png")}
        style={styles.logo}
      />

      <Text style={styles.title}>OMELIA</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={()=>router.push("/treatments")}
      >
        <Text>TRATAMIENTOS</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={()=>router.push("/products")}
      >
        <Text>PRODUCTOS</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={()=>router.push("/appointments")}
      >
        <Text>RESERVAR CITA</Text>
      </TouchableOpacity>

    </View>

  )

}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#0F172A",
justifyContent:"center",
alignItems:"center"
},

logo:{
width:200,
height:150,
backgroundColor:"white",
borderRadius:20,
marginBottom:20
},

title:{
color:"white",
fontSize:28,
marginBottom:40
},

button:{
backgroundColor:"white",
padding:20,
width:200,
borderRadius:15,
marginBottom:20,
alignItems:"center"
}

})