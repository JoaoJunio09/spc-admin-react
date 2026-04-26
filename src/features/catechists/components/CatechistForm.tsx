import { Link } from 'react-router-dom';
import { Utils } from '../../../utils/Utils';

import useFormCatechist from '../hooks/useCatechistForm';
import useLoadCatechist from '../hooks/useLoadCatechist';
import useLoadSteps from '../hooks/useLoadSteps';

import '../styles/catechistForm.css';

function CatechistForm() {

	const { steps } = useLoadSteps();
	const { catechist, isEditing, error: errorLoading } = useLoadCatechist();
	const { 
		formData,
		stepExistingId, 
		setStepExistingId, 
		handleOnChange,
		error, 
		saveOrUpdate
	} = useFormCatechist(catechist);

	return (
		<section className='new-catechist'>
			{errorLoading}
			{error}
			<div className='box-form'>
				<form className='form' onSubmit={saveOrUpdate}>
					<div className='title'>
						<h1>
							{!isEditing ? 'Adicionar um novo Catequista' : 'Editar Catequista existente' }	
						</h1>
					</div>
					<div className='form-group'>
						<label htmlFor="firstName">Nome</label>
						<input 
							type="text" 
							placeholder='Nome'
							name='firstName'
							value={formData.firstName}
							onChange={handleOnChange}
						/>
					</div>
					<div className='form-group'>
						<label htmlFor="lastName">Sobrenome</label>
						<input 
							type="text" 
							placeholder='Sobrenome'
							name='lastName'
							value={formData.lastName}
							onChange={handleOnChange}
						/>
					</div>
					<div className='form-group'>
						<label htmlFor="communityOrParish">
							{!isEditing ? 'Selecione a Paróquia/Comunidade' : 'Paróquia/Comunidade'}
						</label>
						<select 
							name="communityOrParish" 
							id="communityOrParish"
							value={formData.communityOrParish}
							onChange={handleOnChange}
						>
							<option value="">[Selecione]</option>
							<option value="SAO_SEBASTIAO">São Sebastião</option>
							<option value="DIVINO_ESPIRITO_SANTO">Divino Espírito Santo</option>
						</select>
					</div>
					<div className='form-group'>
						<label htmlFor="stepName">
							{!isEditing ? 'Selecione a Etapa' : 'Etapa'}
						</label>
						<select 
							name="stepName"
							id="stepName"
							value={formData.stepName}
							onChange={handleOnChange}
						>
							<option value="">[Selecione a Etapa]</option>
							<option value="PRIMEIRA_ETAPA">1º Etapa</option>
							<option value="SEGUNDA_ETAPA">2º Etapa</option>
							<option value="EUCARISTIA_UM">Eucaristia 1</option>
							<option value="EUCARISTIA_DOIS">Eucaristia 2</option>
							<option value="PRE_CRISMA">Pré Crisma</option>
							<option value="CRISMA">Crisma</option>
						</select>

						<label htmlFor="stepExistingId">Selecione uma Etapa Existente</label>
						<select 
							name="stepExistingId" 
							id="stepExistingId"
							value={stepExistingId}
							onChange={(e) => setStepExistingId(e.target.value)}
						>
							<option value="">[Selecione uma Etapa existente]</option>
							{
								steps?.map(step => (
									<option key={step.id} value={step.id}>{Utils.formatStepName(step.stepName)} - {Utils.displayCatechists(step.catechists)}</option>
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

export default CatechistForm;