import type { IParamsStepAPI } from "../interfaces/step/IParamsStepAPI";
import api from "./api";

const BASE_URL = '/api/steps/v1';

async function getAll(params: IParamsStepAPI) {
	try {
		const response = api.get(BASE_URL, {
			headers: {
				'Content-Type': 'application/json'
			},
			params
		});

		return (await response).data;
	}
	catch (err) {
		throw err;
	}
}

async function getById(id: number) {
	const URL = `${BASE_URL}/${id}`;
	try {
		const response = api.get(URL, {
			headers: {
				'Content-Type': 'application/json'
			},
		});

		return (await response).data;
	}
	catch (err) {
		throw err;
	}
}

export const StepService = {
	getAll,
	getById
};