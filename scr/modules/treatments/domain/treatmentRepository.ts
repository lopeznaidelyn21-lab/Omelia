import { Treatment } from "./treatment"

export interface TreatmentRepository {
  getTreatments(): Promise<Treatment[]>
}