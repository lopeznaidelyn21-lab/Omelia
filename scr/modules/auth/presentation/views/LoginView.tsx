import { supabase } from "@/utils/supabase"
import { router } from "expo-router"
import { useState } from "react"
import { Alert, AppState, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native"

AppState.addEventListener("change", (state) => {
  if(state === "active"){
    supabase.auth.startAutoRefresh();
  }
  else {
    supabase.auth.stopAutoRefresh();
  }
})


export default function LoginView() {

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = async () => {

    if(username.trim() === "" || password.trim() === ""){
      Alert.alert("Error","Debe llenar todos los campos")
      return
    }
    
     const {error } = await supabase.auth.signInWithPassword({
        email: username,
        password: password,
      })
      if(error){
        Alert.alert("Error","Usuario o contraseña incorrectos")
        return
      }

      //Leer el rol del usuario desde la base de datos
      const { data: userData, error: userError } = await supabase
        .from("profiles")//consultar el tutorial de supabase para manejar perfiles de usuario
        .select("role")
        .eq("email", username)
        .single()

    // ADMIN
    //if(username === "admin" && password === "1234"){
      if(userData?.role === "admin"){
      router.replace("/homeAdmin")
      return
    }

    // USUARIO NORMAL
    if(userData?.role === "client"){
      router.replace("/homeClient")
      return
    }

    // SI PONE MAL LA CONTRASEÑA DEL ADMIN
    Alert.alert("Error","Usuario o contraseña incorrectos")

  }

  return (

    <ScrollView contentContainerStyle={styles.container}>

      <View style={styles.logoContainer}>

        <Image
          source={require("../../../../../assets/logo.png")}
          style={styles.logo}
        />

        <Text style={styles.title}>OMELIA</Text>

      </View>

      <View style={styles.formContainer}>

        <Text style={styles.label}>USUARIO</Text>

        <TextInput
          style={styles.input}
          placeholder="Ingrese usuario"
          value={username}
          onChangeText={setUsername}
        />

        <Text style={styles.label}>CONTRASEÑA</Text>

        <TextInput
          style={styles.input}
          placeholder="Ingrese contraseña"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={handleLogin}
        >
          <Text style={styles.buttonText}>
            INICIAR SESIÓN
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.push("/register")}
        >
          <Text style={styles.link}>
            ¿No tienes cuenta? Regístrate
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
width:120,
height:120,
backgroundColor:"white",
borderRadius:20
},

title:{
color:"white",
fontSize:28,
marginTop:10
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