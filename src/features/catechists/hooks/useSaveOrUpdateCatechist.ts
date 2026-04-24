import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import type { CatequistRequest } from "../../../types/catechist/CatechistTypes";
import type { StepRequest } from "../../../types/step/StepTypes";
import { CatechistService } from "../../../services/CatechistService";
import { StepService } from "../../../services/StepService";

export function useSaveOrUpdateCatechist() {
	const [id, setId]																= useState<number | null>(null);
	const [firstName, setFirstName] 								= useState('');
	const [lastName, setLastName] 									= useState('');
	const [communityOrParish, setCommunityOrParish] = useState('');
	const [stepId, setStepId]												= useState<number | null>(null);
	const [stepName, setStepName]										= useState('');
	const [existsStepId, setExistsStepId] 					= useState<number | null>(null);
	const [error, setError] 												= useState<string | null>(null);

	const {catechistId} = useParams();
	
	async function saveOrUpdate(e: {preventDefault: () => void}) {
		e.preventDefault();

		let step: StepRequest = {
			stepName: stepName,
			communityOrParish: communityOrParish
		};

		if (stepId !== null || stepName !== '') {
			if (stepId !== null) step.id = Number(stepId);
			else step.id = null;
		}

		if (existsStepId !== null) {
			const existsStep = await StepService.getById(existsStepId);
			step = {
				id: Number(existsStepId),
				stepName: existsStep.stepName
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
			if (catechistId === '0') {
				await CatechistService.create(catechist);
				console.log(catechist);
			}
			else {
				catechist.id = id;
				console.log(catechist);
				await CatechistService.update(catechist);
			}
		}
		catch (err) {
			setError('Não foi possível criar Catequista');
		}
	}

	async function loadCatechist() {
		try {
			if (!catechistId) {
				setError('ID do Catequista não informado');
				return;
			}

			const id = Number(catechistId);

			if (Number.isNaN(id)) {
				setError('ID do Catequista inválido');
				return;
			}

			const catechist = await CatechistService.getById(id);
			setId(catechist.id);
			setFirstName(catechist.firstName);
			setLastName(catechist.lastName);
			setCommunityOrParish(catechist.communityOrParish);
			setStepId(catechist.step.id);
			setStepName(catechist.step.stepName);

			console.log(catechist);
		}
		catch (err) {
			setError('Não foi possível carregar dados do Catequista');
		}
	}

	useEffect(() => {
		if (catechistId === '0') return;
		else loadCatechist();
	}, [catechistId]);

	return {
		catechistId,
		firstName,
		setFirstName,
		lastName,
		setLastName,
		communityOrParish,
		setCommunityOrParish,
		stepName,
		setStepName,
		existsStepId,
		setExistsStepId,
		error,
		saveOrUpdate
	}
}