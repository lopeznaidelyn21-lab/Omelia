import { StyleSheet, Text, View } from "react-native"

export default function TreatmentCard({ treatment }: any) {

  return (

    <View style={styles.card}>

      <Text style={styles.name}>
        {treatment.name}
      </Text>

      <Text style={styles.description}>
        {treatment.description}
      </Text>

      <Text style={styles.price}>
        ${treatment.price}
      </Text>

    </View>

  )

}

const styles = StyleSheet.create({

  card: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    elevation: 3
  },

  name: {
    fontSize: 18,
    fontWeight: "bold"
  },

  description: {
    color: "gray",
    marginTop: 5
  },

  price: {
    marginTop: 10,
    fontWeight: "bold"
  }

})