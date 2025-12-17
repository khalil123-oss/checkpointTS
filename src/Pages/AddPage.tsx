import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Employe } from "../Types/Employe";
import { Title, Status } from "../Types/Employe";
import { addEmployee } from "../Service/Employeservice";
import "./EditPage.css";

function AddPage() {
	const navigate = useNavigate();

	const [nom, setNom] = useState("");
	const [prenom, setPrenom] = useState("");
	const [salaire, setSalaire] = useState<number | "">("");
	const [title, setTitle] = useState<string>("");
	const [status, setStatus] = useState<string>("");
	const [loading, setLoading] = useState(false);
	const [err, setErr] = useState<string | null>(null);

	async function handleSubmit(ev: React.FormEvent) {
		ev.preventDefault();
		setLoading(true);
		setErr(null);

		const payload: Employe = {
			nom,
			prenom,
			salaire: Number(salaire) || 0,
			title: title ? (title as unknown as Title) : Title.Directeur,
			status: status ? (status as unknown as Status) : Status.active,
		} as Employe;

		try {
			await addEmployee(payload);
			navigate("/");
		} catch (error) {
			const msg = error instanceof Error ? error.message : String(error);
			setErr(msg || "Erreur lors de la création");
		} finally {
			setLoading(false);
		}
	}

	return (
		<div className="p-6 edit-page">
			<h2 className="text-xl mb-4">Créer un nouvel employé</h2>
			{err && <p className="text-red-600">{err}</p>}
			{loading && <p>Création en cours...</p>}
			<form onSubmit={handleSubmit} className="flex flex-col gap-3 max-w-md">
				<input value={nom} onChange={(e) => setNom(e.target.value)} type="text" placeholder="donner votre nom" required />
				<input value={prenom} onChange={(e) => setPrenom(e.target.value)} type="text" placeholder="donner votre prenom" required />
				<input value={String(salaire)} onChange={(e) => setSalaire(e.target.value === "" ? "" : Number(e.target.value))} type="number" placeholder="donner votre salaire" required />

				<label>
					Titre
					<select value={title} onChange={(e) => setTitle(e.target.value)} required>
						<option value="">-- choisir --</option>
						<option value="Directeur">Directeur</option>
						<option value="femme_de_menage">femme_de_menage</option>
						<option value="Guichetier">Guichetier</option>
					</select>
				</label>

				<label>
					Statut
					<select value={status} onChange={(e) => setStatus(e.target.value)} required>
						<option value="">-- choisir --</option>
						<option value="active">active</option>
						<option value="timeOut">timeOut</option>
						<option value="layedOff">layedOff</option>
					</select>
				</label>

				<div className="flex gap-2">
					<button type="submit" disabled={loading} className="bg-green-600 text-white p-2 rounded">Créer</button>
					<button type="button" onClick={() => navigate("/")} className="bg-gray-400 text-white p-2 rounded">Annuler</button>
				</div>
			</form>
		</div>
	);
}

export default AddPage;