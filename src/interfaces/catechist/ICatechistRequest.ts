import type { StepRequest } from "../../types/step/StepTypes";

export interface ICatechistRequest {
	id?: number,
	firstName: string,
	lastName: string,
	communityOrParish: string,
	step: StepRequest
}