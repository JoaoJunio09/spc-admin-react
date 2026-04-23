import type { ParamsCatechistAPI } from "../interfaces/catechist/ParamsCatechistAPI";
import type { Catechists } from "../types/catechist/CatechistType";

import api from "./api";

const URL = `/api/catechists/v1`;

async function getAll(params: ParamsCatechistAPI) {
	try {
		const response = api.get<Catechists>(URL, {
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

export const CatechistService = {
	getAll,
}