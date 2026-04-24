import { Link } from 'react-router-dom';
import '../styles/newCatechist.css';

export default function NewCatechist() {

	

	return (
		<section className='new-catechist'>
			<div className='box-form'>
				<form className='form' onSubmit={() => {}}>
					<div className='title'>
						<h1>Adicionar um novo Catequista</h1>
					</div>
					<div className='form-group'>
						<label htmlFor="text">Nome</label>
						<input type="text" placeholder='Nome' />
					</div>
					<div className='form-group'>
						<label htmlFor="text">Sobrenome</label>
						<input type="text" placeholder='Sobrenome' />
					</div>
					<div className='form-group'>
						<label htmlFor="text">Selecione a paróquia ou Comunidade</label>
						<select name="communityOrParish" id="communityOrParish">
							<option value="SAO_SEBASTIAO">São Sebastião</option>
							<option value="DIVINO_ESPIRITO_SANTO">Divino Espírito Santo</option>
						</select>
					</div>
					<div className='form-group'>
						<label htmlFor="text">Selecione a Etapa</label>
						<select name="step" id="step">
							<option value="PRIMEIRA_ETAPA">1º Etapa</option>
							<option value="SEGUNDA_ETAPA">2º Etapa</option>
							<option value="EUCARISTIA_UM">Eucaristia 1</option>
							<option value="EUCARISTIA_DOIS">Eucaristia 2</option>
							<option value="PRE_CRISMA">Pré Crisma</option>
							<option value="CRISMA">Crisma</option>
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