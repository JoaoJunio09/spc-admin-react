import type { CatechistSummary } from "../../types/catechist/CatechistTypes";
import type { CatechumenByStepResponse } from "../../types/catechumen/CatechumenTypes";

export interface IStepResponse {
	id: number,
	stepName: string,
	communityOrParish: string,
	catechists: CatechistSummary[],
	catechumens: CatechumenByStepResponse[]
};