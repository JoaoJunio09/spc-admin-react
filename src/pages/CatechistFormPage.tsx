import Header from "../components/header";
import CatechistForm from "../features/catechists/components/CatechistForm";

function CatechistFormPage() {
	return (
		<>
			<Header active="catechists" />
			<CatechistForm />
		</>
	);
}

export default CatechistFormPage;