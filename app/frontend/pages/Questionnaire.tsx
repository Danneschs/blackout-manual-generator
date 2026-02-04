import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "@css/index.css";
import "@css/App.css";
import "@css/Form.css";
import Form from "@components/Form";
import ToastBar from "@atoms/ToastBar";
import { TARGET_GROUPS, type TargetGroupId } from "@src/types/targetGroups.d";

interface SectionsData {
	sections: any[];
	checklists?: any[];
}

function Questionnaire() {
	const { targetGroupId } = useParams<{ targetGroupId: TargetGroupId }>();
	const navigate = useNavigate();
	const [showToast, setShowToast] = useState(false);
	const [toastMessage, setToastMessage] = useState("");
	const [toastType, setToastType] = useState("info");
	const [sectionsData, setSectionsData] = useState<SectionsData | null>(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const loadSectionsData = async () => {
			if (!targetGroupId) {
				navigate("/questionnaire");
				return;
			}

			try {
				const data = await import(`@data/sections_${targetGroupId}.json`);
				setSectionsData(data.default || data);
				setLoading(false);
			} catch (error) {
				console.error("Failed to load sections data:", error);
				handleShowToast("Failed to load questionnaire data.", "error");
				navigate("/questionnaire");
			}
		};

		loadSectionsData();
	}, [targetGroupId, navigate]);

	const handleShowToast = (message: string, toastType: string = "info") => {
		setToastMessage(message);
		setToastType(toastType);
		setShowToast(true);
	};

	const targetGroup = TARGET_GROUPS.find((g) => g.id === targetGroupId);

	if (loading) {
		return (
			<div className="questionnaire-page">
				<div>
					<h1>Načítání...</h1>
				</div>
			</div>
		);
	}

	return (
		<div className="questionnaire-page">
			<div>
				<h1>Blackout dotazník</h1>
				{targetGroup && (
					<h2 style={{ textAlign: "center", marginTop: "0.5rem", color: "#666" }}>{targetGroup.name}</h2>
				)}
			</div>
			<Form onShowToast={handleShowToast} sectionsData={sectionsData!} />

			{showToast && (
				<ToastBar
					message={toastMessage}
					position="top"
					type={toastType}
					duration={3000}
					onClose={() => setShowToast(false)}
				/>
			)}
		</div>
	);
}

export default Questionnaire;
