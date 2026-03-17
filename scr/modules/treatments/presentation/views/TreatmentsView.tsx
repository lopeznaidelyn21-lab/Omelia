import { useEffect, useState } from "react"
import { ScrollView, StyleSheet, Text } from "react-native"

import { getTreatments } from "../../application/getTreatments"
import { Treatment } from "../../domain/treatment"
import { TreatmentRepositoryImpl } from "../../infrastructure/treatmentRepositoryImpl"
import TreatmentCard from "../components/TreatmentCard"

export default function TreatmentsView() {

  const [treatments, setTreatments] = useState<Treatment[]>([])

  useEffect(() => {

    const loadTreatments = async () => {

      const repository = new TreatmentRepositoryImpl()
      const data = await getTreatments(repository)

      setTreatments(data)

    }

    loadTreatments()

  }, [])

  return (

    <ScrollView style={styles.container}>

      <Text style={styles.title}>
        Nuestros Tratamientos
      </Text>

      {treatments.map((treatment) => (
        <TreatmentCard key={treatment.id} treatment={treatment} />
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