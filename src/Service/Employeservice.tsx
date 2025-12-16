import axios from "axios";
import type { Employe } from "../Types/Employe";
const apiUrl = import.meta.env.VITE_API_URL
export async function getEmployes(): Promise<Employe[]> {
    try {
        const res = await axios.get<Employe[]>(`${apiUrl}/employees`)
        console.log(res.data)
        return res.data
    } catch (err) {
        console.error(err);
        throw err
    }
}
export async function getEmploye(id: string): Promise<Employe> {
    try {
        const res = await axios.get<Employe>(`${apiUrl}/employees/${id}`)
        return res.data
    } catch (err) {
        console.error(err);
        throw err
    }
}
export async function addEmployee(employee: Employe): Promise<Employe> {
    try {
        const res = await axios.post<Employe>(`${apiUrl}/employees`, employee)
        return res.data

    } catch (err) {
        console.error(err);
        throw err;

    }
}
export async function updateEmploye(id: string, employee: Employe): Promise<Employe> {
    try {
        const res = await axios.put<Employe>(`${apiUrl}/employees/${id}`, employee)
        return res.data

    } catch (error) {
        console.error(error)
        throw error
    }
}
export async function deleteEmployee(id: string): Promise<void> {
    try {
        await axios.delete<Employe>(`${apiUrl}/employees/${id}`)
    } catch (error) {
        console.error(error)
        throw error
    }

}