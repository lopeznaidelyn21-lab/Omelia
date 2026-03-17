import { useEffect, useState } from "react"
import { ScrollView, StyleSheet, Text } from "react-native"

import { getProducts } from "../../application/getProducts"
import { Product } from "../../domain/product"
import { ProductRepositoryImpl } from "../../infrastructure/productRepositoryImpl"
import ProductCard from "../components/ProductCard"

export default function ProductsView() {

  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {

    const loadProducts = async () => {

      const repository = new ProductRepositoryImpl()
      const data = await getProducts(repository)

      setProducts(data)

    }

    loadProducts()

  }, [])

  return (

    <ScrollView style={styles.container}>

      <Text style={styles.title}>
        Productos Disponibles
      </Text>

      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}

    </ScrollView>

  )

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F2F2F2"
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20
  }

})