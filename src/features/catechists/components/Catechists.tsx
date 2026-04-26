import { Pencil, X, Plus } from 'lucide-react';

import '../styles/catechists.css';
import { useCatechists } from '../hooks/useCatechists';
import { Utils } from '../../../utils/Utils';
import Loading from '../../../components/loading';

function Catechists() {

	const { catechists, error, loading, fullName, search, editCatechist, deleteCatechist } = useCatechists();

	if (error) {
		return <p>{error}</p>;
	}

	return (
		<section className="list-catechists">
			{loading && <Loading />}
			<div className='flex-search-button'>
				<div className='box-search'>
					<input 
						type="text" 
						placeholder='Pesquise pelo nome'
						value={fullName}
						onChange={(e) => search(e.target.value)}
					/>
					<small className={`${fullName ? 'small-opacity' : 'small-opacity-none'}`}>
						Resultado para: {fullName}
					</small>
				</div>
				<div className='box-button'>
					<a href="/catequistas/0">
						<button type='button'>
							Novo
							<Plus />
						</button>
					</a>
				</div>
			</div>
			
			<div className='box-table'>
				<table className='table'>
					<thead>
						<tr>
							<th scope='row'>Cód</th>
							<th scope='row'>Nome</th>
							<th scope='row'>Etapa</th>
							<th scope='row'>Paróquia ou Comunidade</th>
							<th scope='row' className='th-actions'></th>
						</tr>
					</thead>
					<tbody>
						{catechists.map(catechist => (
							<tr key={catechist.id}>
								<td>{catechist.id}</td>
								<td>{`${catechist.firstName} ${catechist.lastName}`}</td>
								<td>{Utils.formatStepName(catechist.step.stepName)}</td>
								<td>{Utils.formatCommunityOrParish(catechist.communityOrParish)}</td>
								<td className='actions'>
									<Pencil cursor={'pointer'} onClick={() => editCatechist(catechist.id)} />
									<X cursor={'pointer'} onClick={() => deleteCatechist(catechist.id)} />
								</td>
							</tr>
						))}
					</tbody>
				</table>
				<p>{catechists.length === 0 ? 'Não possui nenhum Catequista cadastrado' : ''}</p>
			</div>
		</section>
	);
}

export default Catechists;