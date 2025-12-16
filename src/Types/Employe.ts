export interface Employe {
    id: number;
    nom: string;
    prenom: string;
    salaire: number;
    title: Title,
    status: Status
}
export enum Title {
    Directeur, femme_de_menage, Guichetier
}
export enum Status {
    active, timeOut, layedOff
}