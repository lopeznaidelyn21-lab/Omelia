import { supabase } from "@/utils/supabase";
import { Product } from "../domain/product";
import { ProductRepository } from "../domain/productRepository";

export class ProductRepositoryImpl implements ProductRepository {

  async getProducts(): Promise<Product[]> {

    const {data, error} = await supabase
      .from("products")
      .select("*");

      return data || [];


  }

}