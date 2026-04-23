import Header from "../components/header";
import Catechists from "../features/catechists/components/Catechists";

export default function CatechistsPage() {
	return (
		<>
			<Header active="catechists" />
			<Catechists />
		</>
	)
}