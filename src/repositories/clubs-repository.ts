import { ClubModel } from "../models/club-model";
import fs from "fs/promises";

const database = [
        { id: 1, name: "Real Madrid", country: "Spain" },
        { id: 2, name: "Manchester United", country: "England" },
        { id: 3, name: "Bayern Munich", country: "Germany" },
        { id: 4, name: "Juventus", country: "Italy" },
        { id: 5, name: "Paris Saint-Germain", country: "France" }
    ];

export const findAllClubs = async (): Promise<ClubModel[]> => {
    const data = await fs.readFile("./src/data/clubs.json", "utf-8");
    const clubs: ClubModel[] = JSON.parse(data);
    return clubs;
    //return database;
}   