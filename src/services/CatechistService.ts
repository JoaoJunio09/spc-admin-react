import type { IParamsCatechistAPI } from "../interfaces/catechist/IParamsCatechistAPI";
import type { CatechistResponse, CatequistRequest } from "../types/catechist/CatechistTypes";

import api from "./api";

const BASE_URL = `/api/catechists/v1`;

async function getAll(params: IParamsCatechistAPI) {
	try {
		const response = api.get<CatechistResponse[]>(BASE_URL, {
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

async function create(catechist: CatequistRequest) {
	try {
		const response = api.post<CatequistRequest>(BASE_URL, catechist, {
			headers: {
				'Content-Type': 'application/json'
			}
		});

		console.log(catechist);

		return (await response).data;
	}
	catch (err) {
		throw err;
	}
}

async function update(catechist: CatequistRequest) {
	try {
		const response = api.put<CatequistRequest>(BASE_URL, catechist, {
			headers: {
				'Content-Type': 'application/json'
			}
		});

		return (await response).data;
	}
	catch (err) {
		throw err;
	}
}

export const CatechistService = {
	getAll,
	create,
	update
}