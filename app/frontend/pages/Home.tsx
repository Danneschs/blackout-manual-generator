import { useNavigate } from "react-router-dom";
import GenericButton from "@atoms/GenericButton";
import "@css/index.css";
import "@css/App.css";
import "@css/Home.css";

function Home() {
	const navigate = useNavigate();

	const handleStart = () => {
		navigate("/questionnaire");
	};

	return (
		<div id="uvod">
			<div className="hero-section">
				<h1>Blackout</h1>
			</div>

			<div className="content-section">
				<div className="info-card">
					<h3>Co je tento web?</h3>
					<p>
						Vyplnění tohoto dotazníku vygeneruje personalizovaný plán připravenosti na blackout, ve kterém
						se nachází užitečné informace a tipy přizpůsobené vašim potřebám.
					</p>
				</div>
				<div className="info-card">
					<h3>Co je blackout?</h3>
					<p>
						Blackout je situace, kdy dojde <strong>k dlouhodobému výpadku elektrického proudu</strong> v
						určité oblasti. Může být způsoben různými faktory, jako jsou přírodní katastrofy, technické
						poruchy nebo dokonce i teroristické útoky. V případě výpadku proudu je vhodné být připraven,
						protože v dnešní době je velké množství informací a zařízení závislých na elektrické energii.
					</p>
				</div>

				<div className="info-card">
					<h3>Proč se připravit na blackout</h3>
					<p>
						V případě blackoutu může dojít k narušení běžného chodu domácnosti i společnosti. Je důležité
						mít připravený plán, jak se v takové situaci zachovat a zajistit si základní potřeby, jako jsou
						například potraviny, voda a léky. Příprava na blackout může zahrnovat také pořízení záložních
						zdrojů energie, jako jsou generátory nebo solární panely.
					</p>
				</div>
			</div>

			<div className="cta-section">
				<GenericButton name="Začít dotazník" onClick={handleStart} primary size="large" />
			</div>
		</div>
	);
}

export default Home;
