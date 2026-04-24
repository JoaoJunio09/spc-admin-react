import { Link } from 'react-router-dom';
import '../styles/newCatechist.css';
import { useLoadSteps } from '../hooks/useLoadSteps';
import type { CatechistSummary } from '../../../types/catechist/CatechistTypes';
import { Utils } from '../../../utils/Utils';
import { useSaveOrUpdateCatechist } from '../hooks/useSaveOrUpdateCatechist';

export default function NewCatechist() {

	const { 
		firstName, setFirstName, 
		lastName, setLastName, 
		communityOrParish, setCommunityOrParish, 
		newStep, setNewStep, 
		existsStep, setExistsStep,
		error,
		saveOrUpdate 
	} = useSaveOrUpdateCatechist();

	const { steps } = useLoadSteps();

	function displayCatechists(catechists: CatechistSummary[]): string {
		let msg = '';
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

	return (
		<section className='new-catechist'>
			<div className='box-form'>
				<form className='form' onSubmit={saveOrUpdate}>
					<div className='title'>
						<h1>Adicionar um novo Catequista</h1>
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
						<label htmlFor="text">Selecione a paróquia ou Comunidade</label>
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
						<label htmlFor="text">Selecione a Etapa</label>
						<select 
							name="newStep" 
							id="newStep"
							value={newStep}
							onChange={(e) => setNewStep(e.target.value)}
						>
							<option value="">[Selecione a Etapa]</option>
							<option value="PRIMEIRA_ETAPA">1º Etapa</option>
							<option value="SEGUNDA_ETAPA">2º Etapa</option>
							<option value="EUCARISTIA_UM">Eucaristia 1</option>
							<option value="EUCARISTIA_DOIS">Eucaristia 2</option>
							<option value="PRE_CRISMA">Pré Crisma</option>
							<option value="CRISMA">Crisma</option>
						</select>

						<p>ou</p>

						<label htmlFor="text">Selecione uma Etapa Existente</label>
						<select 
							name="existsStep" 
							id="existsStep"
							value={existsStep}
							onChange={(e) => setExistsStep(e.target.value)}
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