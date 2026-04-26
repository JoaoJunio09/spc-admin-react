import { useEffect, useState } from "react";
import type { IStepResponse } from "../../../interfaces/step/IStepResponse";
import { StepService } from "../../../services/StepService";

function useLoadSteps() {

	const [steps, setSteps] = useState<IStepResponse[] | null>(null);
	const [error, setError] = useState<string | null>(null);

	async function loadSteps() {
		try {
			setError(null);

			const steps: IStepResponse[] = await StepService.getAll({});
			setSteps(steps);
		}
		catch (err) {
			setError('Erro ao carregar as Etapas');
		}
	}

	useEffect(() => {
		loadSteps();
	}, []);

	return {
		steps
	}
}

export default useLoadSteps;