import { Link } from 'react-router-dom';
import '../styles/newCatechist.css';
import { useLoadSteps } from '../hooks/useLoadSteps';
import type { CatechistSummary } from '../../../types/catechist/CatechistTypes';
import { Utils } from '../../../utils/Utils';
import { useSaveOrUpdateCatechist } from '../hooks/useSaveOrUpdateCatechist';

export default function NewCatechist() {

	const {
		catechistId,
		firstName, setFirstName, 
		lastName, setLastName, 
		communityOrParish, setCommunityOrParish, 
		stepName, setStepName, 
		existsStepId, setExistsStepId,
		error,
		saveOrUpdate 
	} = useSaveOrUpdateCatechist();

	const { steps } = useLoadSteps();

	function displayCatechists(catechists: CatechistSummary[]): string {
		let msg = '';
		if (catechists.length === 0) {
			return 'Não possui Catequista (adicione um)';
		}
		for (let i = 0; i < catechists.length; i++) {
			if (i === 0) {
				msg += `${catechists[i].firstName}`;
			}
			else {
				msg += ` & ${catechists[i].firstName}`;
			}
		}
		return msg;
	}

	<p>{error}</p>

	return (
		<section className='new-catechist'>
			<div className='box-form'>
				<form className='form' onSubmit={saveOrUpdate}>
					<div className='title'>
						<h1>
							{catechistId === '0' ? 'Adicionar um novo Catequista' : 'Editar o Catequista existente'}
						</h1>
					</div>
					<div className='form-group'>
						<label htmlFor="text">Nome</label>
						<input 
							type="text" 
							placeholder='Nome'
							value={firstName}
							onChange={(e) => setFirstName(e.target.value)}
						/>
					</div>
					<div className='form-group'>
						<label htmlFor="text">Sobrenome</label>
						<input 
							type="text" 
							placeholder='Sobrenome'
							value={lastName}
							onChange={(e) => setLastName(e.target.value)}
						/>
					</div>
					<div className='form-group'>
						<label htmlFor="text">{catechistId === '0' ? 'Selecione a Paróquia/Comunidade' : 'Paróquia/Comunidade'}</label>
						<select 
							name="communityOrParish" 
							id="communityOrParish"
							value={communityOrParish}
							onChange={(e) => setCommunityOrParish(e.target.value)}
						>
							<option value="">[Selecione]</option>
							<option value="SAO_SEBASTIAO">São Sebastião</option>
							<option value="DIVINO_ESPIRITO_SANTO">Divino Espírito Santo</option>
						</select>
					</div>
					<div className='form-group'>
						<label htmlFor="text">{catechistId === '0' ? 'Selecione a Etapa' : 'Etapa'}</label>
						<select 
							name="stepName" 
							id="stepName"
							value={stepName}
							onChange={(e) => setStepName(e.target.value)}
						>
							<option value="">[Selecione a Etapa]</option>
							<option value="PRIMEIRA_ETAPA">1º Etapa</option>
							<option value="SEGUNDA_ETAPA">2º Etapa</option>
							<option value="EUCARISTIA_UM">Eucaristia 1</option>
							<option value="EUCARISTIA_DOIS">Eucaristia 2</option>
							<option value="PRE_CRISMA">Pré Crisma</option>
							<option value="CRISMA">Crisma</option>
						</select>

						{catechistId === '0' ? <p>ou</p> : ''}

						<label htmlFor="text">Selecione uma Etapa Existente</label>
						<select 
							name="existsStepId" 
							id="existsStepId"
							value={Number(existsStepId)}
							onChange={(e) => setExistsStepId(Number(e.target.value))}
						>
							<option value="">[Selecione uma Etapa existente]</option>
							{
								steps?.map(step => (
									<option key={step.id} value={step.id}>{Utils.formatStepName(step.stepName)} - {displayCatechists(step.catechists)}</option>
								))
							}
						</select>
					</div>

					<div className='box-buttons'>
						<Link className='button' to='/catequistas'>Voltar</Link>
						<button type='submit'>Confirmar</button>
					</div>
				</form>
			</div>
		</section>
	);
}