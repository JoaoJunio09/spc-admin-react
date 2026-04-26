import { useEffect, useState } from "react";
import type { CatechistResponse, CatequistRequest } from "../../../types/catechist/CatechistTypes";
import type { StepRequest } from "../../../types/step/StepTypes";
import { CatechistService } from "../../../services/CatechistService";
import { useNavigate } from "react-router-dom";
import { StepService } from "../../../services/StepService";

type CatechistFormData = {
	id: number | null,
	firstName: string,
	lastName: string,
	communityOrParish: string,
	stepId: number | null,
	stepName: string
}

function useFormCatechist(catechist?: CatechistResponse | null) {
	const [formData, setFormData] = useState<CatechistFormData>({
		id: null,
		firstName: '',
		lastName: '',
		communityOrParish: '',
		stepId: null,
		stepName: ''
	});
	const [stepExistingId, setStepExistingId] = useState('');
	const [error, setError] 									= useState<string | null>(null);

	const navigate = useNavigate();

	useEffect(() => {
		if (!catechist) return;
		setFormData({
			id: catechist.id,
			firstName: catechist.firstName,
			lastName: catechist.lastName,
			communityOrParish: catechist.communityOrParish,
			stepId: catechist.step.id,
			stepName: catechist.step.stepName
		});
	}, [catechist]);

	function handleOnChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
		const { name, value } = e.target;

		setFormData((prev) => ({
			...prev,
			[name]: value,
		}));
	}

	async function saveOrUpdate(e: { preventDefault: () => void }) {
		e.preventDefault();

		let isEditing = false;

		if (!formData) return;
		if (formData.id !== null) isEditing = true;

		let step: StepRequest | null;

		if (Number(stepExistingId) !== 0) {
			step = {
				id: Number(stepExistingId)
			}
		}
		else {
			step = {
				id: formData.stepId,
				stepName: formData.stepName,
				communityOrParish: formData.communityOrParish
			}
		}

		const catechist:CatequistRequest = {
			id: formData.id,
			firstName: formData.firstName,
			lastName: formData.lastName,
			communityOrParish: formData.communityOrParish,
			step: step
		}

		try {
			setError(null);

			if (isEditing) {
				const catechistUpdated = await CatechistService.update(catechist);
				navigate('/catequistas');
			}
			else {
				const catechistCreated = await CatechistService.create(catechist);
				navigate('/catequistas');
			}
		}
		catch (err) {
			setError('Erro ao salvar');
		}
	}

	return {
		formData,
		stepExistingId,
		setStepExistingId,
		handleOnChange,
		error,
		saveOrUpdate
	}
}

export default useFormCatechist;