import { StyleSheet, Text, View } from "react-native"

export default function ProductCard({ product }: any) {

  return (

    <View style={styles.card}>

      <Text style={styles.name}>{product.name}</Text>

      <Text style={styles.description}>
        {product.description}
      </Text>

      <Text style={styles.price}>
        ${product.price}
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