import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Masses from "./pages/Masses";
import CatechistsPage from "./pages/CatechistsPage";
import NewCatechistPage from "./pages/NewCatechistPage";

export default function RoutesApp() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/missas" element={<Masses />} />
				<Route path="/catequistas" element={<CatechistsPage />} />
				<Route path="/catequistas/novo/:catechistId" element={<NewCatechistPage />} />
			</Routes>
		</BrowserRouter>
	);
}