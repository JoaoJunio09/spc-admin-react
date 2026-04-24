import { useEffect, useState } from "react";
import type { CatechistResponse } from "../../../types/catechist/CatechistTypes";

import { CatechistService } from "../../../services/CatechistService";
import type { IParamsCatechistAPI } from "../../../interfaces/catechist/IParamsCatechistAPI";

export function useCatechists() {
	const [catechists, setCatechists] = useState<CatechistResponse[]>([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const [fullName, setFullName] = useState('');

	async function loadCatechists(params: IParamsCatechistAPI) {
		try {
			setLoading(true);
			setError(null);

			const data: CatechistResponse[] = await CatechistService.getAll(params);
			setCatechists(data);
		} 
		catch (err) {
			setError('Erro ao carregar catequistas');
		} 
		finally {
			setLoading(false);
		}
	}

	function search(value: string) {
		setFullName(value);
		loadCatechists({ fullName: value });
	}

	useEffect(() => {
		loadCatechists({});
	}, []);

	return {
		catechists,
		error,
		loading,
		fullName,
		search,
	};
}