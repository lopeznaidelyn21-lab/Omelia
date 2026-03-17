import { Product } from "./product"

export interface ProductRepository {
  getProducts(): Promise<Product[]>
}