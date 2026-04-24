import { useState } from "react";
import type { Catechist } from "../../../types/catechist/CatechistType";
import { useParams } from "react-router-dom";

export function useSaveOrUpdateCatechist() {
	const [catechist, setCatechist] 								= useState<Catechist | null>(null);

	const [firstName, setFirstName] 								= useState('');
	const [lastName, setLastName] 									= useState('');
	const [communityOrParish, setCommunityOrParish] = useState('');
	const [stepId, setStepId] 											= useState(null);

	const [error, setError] 												= useState<string | null>(null);

	const {catechistId} = useParams();
	
	async function saveOrUpdate(e: {preventDefault: () => void}) {
		e.preventDefault();

		

		try {
			setError(null);

			const catechistCreated = 
		}
		catch (err) {
			setError('Não foi possível criar Catequista');
		}
	}

	return {
		catechist,
		firstName,
		setFirstName,
		lastName,
		setLastName,
		communityOrParish,
		setCommunityOrParish,
		stepId,
		setStepId,
		saveOrUpdate
	}
}