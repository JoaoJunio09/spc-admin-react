import type { StepOfCatechistResponse } from "../../types/step/StepTypes";

export interface ICatechistResponse {
	id: number,
	firstName: string,
	lastName: string,
	communityOrParish: string,
	step: StepOfCatechistResponse
}