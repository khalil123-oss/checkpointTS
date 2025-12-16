import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { Employe } from "../Types/Employe";
import { Title, Status } from "../Types/Employe";
import { getEmploye, updateEmploye } from "../Service/Employeservice";
import "./EditPage.css";

function EditPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [salaire, setSalaire] = useState<number | "">("");
  const [title, setTitle] = useState<string>("");
  const [status, setStatus] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    getEmploye(id)
      .then((e) => {
        setNom(e.nom);
        setPrenom(e.prenom);
        setSalaire(e.salaire);
        
        setTitle(String(e.title ?? ""));
        setStatus(String(e.status ?? ""));
      })
      .catch((error) => setErr(error.message || "Erreur lors du chargement"))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (!id) return;
    setLoading(true);
    setErr(null);
    const payload: Employe = {
      id: Number(id),
      nom,
      prenom,
      salaire: Number(salaire) || 0,
      
      title: title ? (title as unknown as Title) : Title.Directeur,
      status: status ? (status as unknown as Status) : Status.active,
    };
    try {
      await updateEmploye(id, payload as unknown as Employe);
      navigate("/");
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      setErr(msg || "Erreur lors de la mise à jour");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-6 edit-page">
      <h2 className="text-xl mb-4">Modifier l'employé</h2>
      {err && <p className="text-red-600">{err}</p>}
      {loading && <p>Chargement...</p>}
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 max-w-md">
        <input value={nom} onChange={(e) => setNom(e.target.value)} type="text" placeholder="donner votre nom" />
        <input value={prenom} onChange={(e) => setPrenom(e.target.value)} type="text" placeholder="donner votre prenom" />
        <input value={String(salaire)} onChange={(e) => setSalaire(e.target.value === "" ? "" : Number(e.target.value))} type="number" placeholder="donner votre salaire" />

        <label>
          Titre
          <select value={title} onChange={(e) => setTitle(e.target.value)}>
            <option value="">-- choisir --</option>
            <option value="Directeur">Directeur</option>
            <option value="femme_de_menage">femme_de_menage</option>
            <option value="Guichetier">Guichetier</option>
          </select>
        </label>

        <label>
          Statut
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">-- choisir --</option>
            <option value="active">active</option>
            <option value="timeOut">timeOut</option>
            <option value="layedOff">layedOff</option>
          </select>
        </label>

        <div className="flex gap-2">
          <button type="submit" disabled={loading} className="bg-green-600 text-white p-2 rounded">Enregistrer</button>
        </div>
      </form>
    </div>
  );
}

export default EditPage;