import { TreatmentRepository } from "../domain/treatmentRepository"

export const getTreatments = async (repository: TreatmentRepository) => {
  return repository.getTreatments()
}