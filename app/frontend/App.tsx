import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "@pages/Home";
import TargetGroupSelection from "@pages/TargetGroupSelection";
import TargettedQuestionnaire from "@src/pages/TargettedQuestionnaire";
import Results from "@pages/Results";
import "@css/index.css";
import "@css/App.css";
import "@css/Utilities.css";

function App() {
	return (
		<Router basename={import.meta.env.BASE_URL}>
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/questionnaire" element={<TargetGroupSelection />} />
				<Route path="/questionnaire/:targetGroupId" element={<TargettedQuestionnaire />} />
				<Route path="/results/:targetGroupId" element={<Results />} />
			</Routes>
		</Router>
	);
}

export default App;
