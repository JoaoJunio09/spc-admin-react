import { useEffect, useState } from "react";
import type { Catechists } from "../../../types/catechist/CatechistType";

import { CatechistService } from "../../../services/CatechistService";
import type { ParamsCatechistAPI } from "../../../interfaces/catechist/ParamsCatechistAPI";

export function useCatechists() {
	const [catechists, setCatechists] = useState<Catechists>([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const [fullName, setFullName] = useState('');

	async function loadCatechists(params: ParamsCatechistAPI) {
		try {
			setLoading(true);
			setError(null);

			const data: Catechists = await CatechistService.getAll(params);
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