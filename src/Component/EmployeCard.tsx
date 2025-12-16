import { type Employe, Status,  } from "../Types/Employe";
import "./EmployeeCard.css";
import { Link } from 'react-router-dom';


export default function EmployeeCard({ employe }: { employe: Employe }) {
    return (
        <div className="employee-card">
            <div className="employee-header">
                <h3>
                    {employe.prenom} {employe.nom}
                </h3>

                
                <span
                    className={`status ${employe.status === Status.active ? "active" : "inactive"}`}
                >
                    {employe.status}
                </span>
                
                <Link to={`/edit/${employe.id}`} className="edit-link" style={{marginLeft:8, background:'#1f6feb', color:'#fff', padding:'4px 8px', borderRadius:6, textDecoration:'none'}}>Edit</Link>
            </div>

            <div className="employee-body">
                <p><strong>ID :</strong> {employe.id}</p>
                <p><strong>salaire :</strong> {employe.salaire} DN</p>
                <p><strong>Titre :</strong> {employe.title}</p>
                
            </div>
        </div>
    );
}
