import { useNavigate } from "react-router-dom";
import "@css/index.css";
import "@css/App.css";
import "@css/Form.css";
import Form from "@components/Form";
import { TARGET_GROUPS } from "@src/types/targetGroups.d";

function TargetGroupSelection() {
	const navigate = useNavigate();

	const handleGroupSelection = (item: { id: string; text: string }) => {
		navigate(`/questionnaire/${item.id}`);
	};

	const formItems = TARGET_GROUPS.map((group) => ({
		id: group.id,
		text: group.name,
	}));

	return (
		<div className="questionnaire-page">
			<div>
				<h1>Blackout dotazník</h1>
			</div>
			<div>
				<Form
					items={formItems}
					onItemSelect={handleGroupSelection}
					headerText="Výběr cílové skupiny"
					questionText="Do jaké skupiny patříte?"
				/>
			</div>
		</div>
	);
}

export default TargetGroupSelection;
