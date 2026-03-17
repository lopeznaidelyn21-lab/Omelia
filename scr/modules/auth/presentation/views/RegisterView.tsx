import { router } from "expo-router"
import { useState } from "react"
import { Alert, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native"

export default function RegisterView() {

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleRegister = () => {

    if(name.trim() === "" || email.trim() === "" || password.trim() === ""){
      Alert.alert("Error","Debe llenar todos los campos")
      return
    }

    Alert.alert("Registro exitoso")

    router.replace("/")

  }

  return (

    <ScrollView contentContainerStyle={styles.container}>

      <View style={styles.logoContainer}>

        <Image
          source={require("../../../../../assets/logo.png")}
          style={styles.logo}
        />

        <Text style={styles.title}>OMELIA</Text>
        <Text style={styles.subtitle}>Crear cuenta</Text>

      </View>

      <View style={styles.formContainer}>

        <Text style={styles.label}>NOMBRE</Text>

        <TextInput
          style={styles.input}
          placeholder="Ingrese su nombre"
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>EMAIL</Text>

        <TextInput
          style={styles.input}
          placeholder="Ingrese su correo"
          value={email}
          onChangeText={setEmail}
        />

        <Text style={styles.label}>CONTRASEÑA</Text>

        <TextInput
          style={styles.input}
          placeholder="Ingrese su contraseña"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={handleRegister}
        >
          <Text style={styles.buttonText}>
            REGISTRARSE
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.replace("/")}
        >
          <Text style={styles.link}>
            ¿Ya tienes cuenta? Inicia sesión
          </Text>
        </TouchableOpacity>

      </View>

    </ScrollView>

  )

}

const styles = StyleSheet.create({

container:{
flexGrow:1,
backgroundColor:"#0F172A",
justifyContent:"center",
padding:20
},

logoContainer:{
alignItems:"center",
marginBottom:40
},

logo:{
width:200,
height:150,
backgroundColor:"white",
borderRadius:20
},

title:{
color:"white",
fontSize:28,
marginTop:10
},

subtitle:{
color:"lightgray",
marginTop:5
},

formContainer:{
backgroundColor:"#F2F2F2",
padding:25,
borderRadius:20
},

label:{
marginTop:10
},

input:{
backgroundColor:"#E5E5E5",
padding:15,
borderRadius:15,
marginTop:5
},

button:{
backgroundColor:"#111827",
padding:15,
borderRadius:15,
marginTop:20,
alignItems:"center"
},

buttonText:{
color:"white",
fontWeight:"bold"
},

link:{
textAlign:"center",
marginTop:15,
color:"gray"
}

})