import { Power } from 'lucide-react';

import './index.css';

import logo from '../../assets/brasao_paroquia.png';

interface Props {
	active: string,
}

export default function Header({active}: Props) {

	function activateTheMenu(menuActual: string): string {
		if (active === 'home' && menuActual === 'home') return 'active';
		else if (active === 'masses' && menuActual === 'masses') return 'active';
		else if (active === 'catechists' && menuActual === 'catechists') return 'active';
		else if (active === 'steps' && menuActual === 'steps') return 'active';
		else if (active === 'catechumens' && menuActual === 'catechumens') return 'active';
		else return '';
	}

	return (
		<header className="header">
			<img src={logo} alt="Logo" className='logo' />

			<nav className="nav">
				<ul className="menu">
					<li className='menu-item'><a href="/" className={`menu-link ${activateTheMenu('home')}`}>Inicio</a></li>
					<li className='menu-item'><a href="/missas" className={`menu-link ${activateTheMenu('masses')}`}>Missas</a></li>
					<li className='menu-item'><a href="/catequistas" className={`menu-link ${activateTheMenu('catechists')}`}>Catequistas</a></li>
					<li className='menu-item'><a href="/" className={`menu-link ${activateTheMenu('steps')}`}>Etapas</a></li>
					<li className='menu-item'><a href="/" className={`menu-link ${activateTheMenu('catechumens')}`}>Catequizandos</a></li>
				</ul>

				<Power cursor={'pointer'} className='power' />
			</nav>
		</header>
	);
}