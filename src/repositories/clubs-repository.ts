import { ClubModel } from "../models/club-model";

const database = [
        { id: 1, name: "Real Madrid", country: "Spain" },
        { id: 2, name: "Manchester United", country: "England" },
        { id: 3, name: "Bayern Munich", country: "Germany" },
        { id: 4, name: "Juventus", country: "Italy" },
        { id: 5, name: "Paris Saint-Germain", country: "France" }
    ];

export const findAllClubs = async (): Promise<ClubModel[]> => {
    return database;
}   