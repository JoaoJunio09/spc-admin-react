import type { StepOfCatechistResponseDTO } from "./StepOfCatechistResponseDTO";

export interface CatechistResponseDTO {
	id: number,
	firstName: string,
	lastName: string,
	communityOrParish: string,
	step: StepOfCatechistResponseDTO
}