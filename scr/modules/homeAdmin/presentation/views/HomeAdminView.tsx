import { router } from "expo-router"
import { StyleSheet, Text, TouchableOpacity, View } from "react-native"

export default function HomeAdminView(){

return(

<View style={styles.container}>

<Text style={styles.title}>
Panel Administrador
</Text>

<TouchableOpacity
style={styles.button}
onPress={()=>router.push("/users")}
>
<Text>GESTIONAR USUARIOS</Text>
</TouchableOpacity>

<TouchableOpacity
style={styles.button}
onPress={()=>router.push("/appointments")}
>
<Text>VER CITAS</Text>
</TouchableOpacity>

<TouchableOpacity
style={styles.button}
onPress={()=>router.push("/products")}
>
<Text>GESTIONAR PRODUCTOS</Text>
</TouchableOpacity>

<TouchableOpacity
style={styles.button}
onPress={()=>router.push("/treatments")}
>
<Text>GESTIONAR TRATAMIENTOS</Text>
</TouchableOpacity>

</View>

)

}

const styles = StyleSheet.create({

container:{
flex:1,
justifyContent:"center",
alignItems:"center",
backgroundColor:"#0F172A"
},

title:{
color:"white",
fontSize:28,
marginBottom:40
},

button:{
backgroundColor:"white",
padding:20,
width:250,
borderRadius:15,
marginBottom:20,
alignItems:"center"
}

})