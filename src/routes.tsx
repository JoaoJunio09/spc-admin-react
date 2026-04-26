import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Masses from "./pages/Masses";
import CatechistsPage from "./pages/CatechistsPage";
import CatechistFormPage from "./pages/CatechistFormPage";

export default function RoutesApp() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/missas" element={<Masses />} />
				<Route path="/catequistas" element={<CatechistsPage />} />
				<Route path="/catequistas/:catechistId" element={<CatechistFormPage />} />
			</Routes>
		</BrowserRouter>
	);
}