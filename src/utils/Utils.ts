function formatStepName(stepName: string): string {
	if (stepName === 'PRIMEIRA_ETAPA') return '1º Etapa';
	else if (stepName === 'SEGUNDA_ETAPA') return '2º Etapa';
	else if (stepName === 'EUCARISTIA_UM') return 'Eucaristia 1';
	else if (stepName === 'EUCARISTIA_DOIS') return 'Eucaristia 2';
	else if (stepName === 'PRE_CRISMA') return 'Pré Crisma';
	else return 'Crisma';
}

function formatCommunityOrParish(communityOrParish: string): string {
	if (communityOrParish === 'SAO_SEBASTIAO') return 'São Sebastião';
	else return 'Divino Espírito Santo';
}

export const Utils = {
	formatStepName,
	formatCommunityOrParish,
};