import { Product } from "../domain/product"
import { ProductRepository } from "../domain/productRepository"

export class ProductRepositoryImpl implements ProductRepository {

  async getProducts(): Promise<Product[]> {

    return [
      {
        id: "1",
        name: "Crema Hidratante",
        description: "Hidrata y suaviza la piel",
        price: 12
      },
      {
        id: "2",
        name: "Aceite Corporal",
        description: "Aceite natural para masajes",
        price: 18
      },
      {
        id: "3",
        name: "Mascarilla Facial",
        description: "Revitaliza y limpia el rostro",
        price: 10
      },
      {
        id: "4",
        name: "Shampoo Capilar",
        description: "Fortalece y da brillo al cabello",
        price: 9
      }
    ]

  }

}