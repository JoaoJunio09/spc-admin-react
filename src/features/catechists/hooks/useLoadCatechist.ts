import { useEffect, useState } from "react";
import type { CatechistResponse } from "../../../types/catechist/CatechistTypes";
import { useParams } from "react-router-dom";
import { CatechistService } from "../../../services/CatechistService";

function useLoadCatechist() {
	const [catechist, setCatechist] = useState<CatechistResponse | null>(null);
	const [error, setError] = useState<string | null>(null);

	const { catechistId } = useParams();

	const isEditing = !!catechistId && Number(catechistId) !== 0;

	useEffect(() => {
		if (!isEditing) return;

		loadCatechist();
	}, [catechistId]);

	async function loadCatechist() {
		const id = Number(catechistId);
		
		if (Number.isNaN(id)) {
			setError('ID inválido');
			return;
		}

		try {
			setError(null);

			const data = await CatechistService.getById(id);
			setCatechist(data);
		}
		catch (err) {
			setError('Erro ao buscar Catequista');
		}
	}

	return {
		catechist,
		isEditing,
		error
	};
}

export default useLoadCatechist;