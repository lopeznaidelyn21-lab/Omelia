import { Treatment } from "../domain/treatment"
import { TreatmentRepository } from "../domain/treatmentRepository"

export class TreatmentRepositoryImpl implements TreatmentRepository {

  async getTreatments(): Promise<Treatment[]> {

    return [

      {
        id: "1",
        name: "Limpieza Facial",
        description: "Tratamiento para limpiar y revitalizar la piel",
        price: 25
      },

      {
        id: "2",
        name: "Masaje Relajante",
        description: "Masaje corporal para aliviar el estrés",
        price: 40
      },

      {
        id: "3",
        name: "Tratamiento Capilar",
        description: "Nutrición profunda para el cabello",
        price: 30
      },

      {
        id: "4",
        name: "Manicure",
        description: "Cuidado y belleza para tus manos",
        price: 15
      }

    ]

  }

}