import { ProductRepository } from "../domain/productRepository"

export const getProducts = async (repository: ProductRepository) => {
  return repository.getProducts()
}