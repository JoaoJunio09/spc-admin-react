import { useState } from "react";
import { useParams } from "react-router-dom";

import type { CatequistRequest } from "../../../types/catechist/CatechistTypes";
import type { StepRequest } from "../../../types/step/StepTypes";
import { CatechistService } from "../../../services/CatechistService";

export function useSaveOrUpdateCatechist() {
	const [firstName, setFirstName] 								= useState('');
	const [lastName, setLastName] 									= useState('');
	const [communityOrParish, setCommunityOrParish] = useState('');
	const [newStep, setNewStep] 										= useState('');
	const [existsStep, setExistsStep] 							= useState('');

	const [error, setError] 												= useState<string | null>(null);

	const {catechistId} = useParams();
	
	async function saveOrUpdate(e: {preventDefault: () => void}) {
		e.preventDefault();

		console.log(communityOrParish);

		let step: StepRequest = {};

		if (newStep !== '') {
			step = {
				stepName: newStep,
				communityOrParish: communityOrParish
			};
		}

		if (existsStep !== '') {
			step = {
				id: Number.parseInt(existsStep)
			}
		}

		const catechist: CatequistRequest = {
			firstName: firstName,
			lastName: lastName,
			communityOrParish: communityOrParish,
			step: step
		};

		try {
			setError(null);
			await CatechistService.create(catechist);

		}
		catch (err) {
			setError('Não foi possível criar Catequista');
		}
	}

	return {
		firstName,
		setFirstName,
		lastName,
		setLastName,
		communityOrParish,
		setCommunityOrParish,
		newStep,
		setNewStep,
		existsStep,
		setExistsStep,
		error,
		saveOrUpdate
	}
}