
import { useEffect, useState } from 'react'
import type { Employe } from '../Types/Employe'
import { Status } from '../Types/Employe'
import { getEmployes, deleteEmployee } from '../Service/Employeservice'
import './Employe.css'
import { Link } from 'react-router-dom'

function DeletePage() {

	const [employees, setEmployees] = useState<Array<Employe>>([])
	const [err, setErr] = useState<string>('')

	useEffect(() => {
		getEmployes()
			.then(data => setEmployees(data))
			.catch(error => setErr(error.message))
	}, [])

	async function handleDelete(id: number) {
		const confirmed = window.confirm('Confirmer la suppression de cet employé ?')
		if (!confirmed) return
		try {
			await deleteEmployee(String(id))
			setEmployees(prev => prev.filter(e => e.id !== id))
		} catch (error) {
			const message = error instanceof Error ? error.message : String(error)
			setErr(message || 'Erreur lors de la suppression')
		}
	}

	if (err) return <p className='text-2x1 text-red-800 border border-red bg-red-200 rounded-xl p-3'>{err}</p>

	return (
		<div className='flex flex-col p-6 gap-6 items-center'>
			<Link to='/' className='back-link'> ← Retour à la liste</Link>
			{employees.map(e => (
				<div className="employee-card" key={e.id}>
					<div className="employee-header">
						<h3>{e.prenom} {e.nom}</h3>
						<span className={`status ${e.status === Status.active ? "active" : "inactive"}`}>
							{e.status}
						</span>
						<button onClick={() => handleDelete(e.id)} style={{ marginLeft: 8, background: '#d9534f', color: '#fff', padding: '4px 8px', borderRadius: 6, border: 'none' }}>Delete</button>
					</div>
					<div className="employee-body">
						<p><strong>ID :</strong> {e.id}</p>
						<p><strong>salaire :</strong> {e.salaire} DN</p>
						<p><strong>Titre :</strong> {e.title}</p>
					</div>
				</div>
			))}
		</div>
	)
}

export default DeletePage

