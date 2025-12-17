import { useEffect, useState } from 'react'
import type { Employe } from '../Types/Employe'
import{ getEmployes } from '../Service/Employeservice'
import './Employe.css'

import EmployeCard from '../Component/EmployeCard'
import { Link } from 'react-router-dom'

function Employee() {

    const [employees, setEmployees] = useState<Array<Employe>>([])
    const [err, setErr] = useState<string>('')
    useEffect(() => {
        getEmployes()
            .then(data => setEmployees(data))
            .catch(error => setErr(error.message))
    }, [])
    if (err) return <p className='text-2x1 text-red-800 border border-red bg-red-200 rounded-xl p-3'>{err}</p>
    return (
        <div className='flex flex-col p-6 gap-6 items-center'>
            <div style={{ display: 'flex', gap: 12 }}>
                <Link to='/add' className='text-xl bg-blue-600 text-white p-3 w-md text-center rounded-2x1'> ➕ create new employe</Link>
                <Link to='/delete' className='text-xl bg-red-600 text-white p-3 w-md text-center rounded-2x1'> 🗑️ delete employe</Link>
            </div>
            {employees.map(e => (
                <EmployeCard employe={e} key={e.id} />
            ))}
        </div>
    )
}

export default Employee