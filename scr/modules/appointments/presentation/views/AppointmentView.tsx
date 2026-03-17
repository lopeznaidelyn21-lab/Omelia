import DateTimePicker from "@react-native-community/datetimepicker"
import { useState } from "react"
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native"
import { Appointment, appointments } from "../../infrastructure/appointmentStorage"
//import { Appointment, appointments } from "../../infrastructure/appointmentStorage"

export default function AppointmentView(){

const [treatment,setTreatment] = useState("")
const [date,setDate] = useState(new Date())
const [time,setTime] = useState("")
const [showCalendar,setShowCalendar] = useState(false)

const onChangeDate = (event:any, selectedDate:any) => {

setShowCalendar(false)

if(selectedDate){
setDate(selectedDate)
}

}

const handleAppointment = () => {

if(treatment.trim()==="" || time.trim()===""){
Alert.alert("Error","Debe llenar todos los campos")
return
}

const newAppointment: Appointment = {
treatment,
date: date.toLocaleDateString(),
time
}

appointments.push(newAppointment)

Alert.alert("Cita registrada","Tu cita fue reservada correctamente")

setTreatment("")
setTime("")

}

return(

<ScrollView contentContainerStyle={styles.container}>

<Text style={styles.title}>
Reservar Cita
</Text>

<View style={styles.form}>

<Text style={styles.label}>TRATAMIENTO</Text>

<TextInput
style={styles.input}
placeholder="Ej: Limpieza Facial"
value={treatment}
onChangeText={setTreatment}
/>

<Text style={styles.label}>FECHA</Text>

<TouchableOpacity
style={styles.input}
onPress={()=>setShowCalendar(true)}
>

<Text>
{date.toLocaleDateString()}
</Text>

</TouchableOpacity>

{showCalendar && (

<DateTimePicker
value={date}
mode="date"
display="default"
onChange={onChangeDate}
/>

)}

<Text style={styles.label}>HORA</Text>

<TextInput
style={styles.input}
placeholder="Ej: 3:00 PM"
value={time}
onChangeText={setTime}
/>

<TouchableOpacity
style={styles.button}
onPress={handleAppointment}
>

<Text style={styles.buttonText}>
RESERVAR CITA
</Text>

</TouchableOpacity>

</View>

<Text style={styles.subtitle}>
Citas registradas
</Text>

{appointments.map((a: Appointment, index: number) => (

<View key={index} style={styles.card}>

<Text>Tratamiento: {a.treatment}</Text>
<Text>Fecha: {a.date}</Text>
<Text>Hora: {a.time}</Text>

</View>

))}

</ScrollView>

)

}

const styles = StyleSheet.create({

container:{
flexGrow:1,
backgroundColor:"#0F172A",
padding:20
},

title:{
color:"white",
fontSize:28,
marginBottom:30,
textAlign:"center"
},

subtitle:{
color:"white",
fontSize:20,
marginTop:30,
marginBottom:10
},

form:{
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

card:{
backgroundColor:"white",
padding:15,
borderRadius:15,
marginBottom:10
}

})