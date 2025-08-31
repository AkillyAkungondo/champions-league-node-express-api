import { playerModel } from "../models/player-model";
import { statisticsModel } from "../models/statistics-model";

const database: playerModel[] = [
  {
    id: 86,
    name: "Cristiano Ronaldo",
    club: "Manchester United",
    nationality: "Portugal",
    position: "Striker",
    statistics: {
      Overall: 98,
      Pace: 89,
      Shooting: 95,
      Passing: 82,
      Dribbling: 87,
      Defending: 60,
      Physical: 85,
    },
  },
  {
    id: 65,
    name: "Lionel Messi",
    club: "Paris Saint-Germain",
    nationality: "Argentina",
    position: "Forward",
    statistics: {
      Overall: 97,
      Pace: 85,
      Shooting: 92,
      Passing: 91,
      Dribbling: 95,
      Defending: 40,
      Physical: 70,
    },
  },
];

export const findAllPlayers = async (): Promise<playerModel[]> => {
  return database;
};

export const findPlayerByID = async (
  id: number
): Promise<playerModel | undefined> => {
  return database.find((player) => player.id === id);
};

export const insertPlayer = async (player:playerModel) => {
  database.push(player)
  
}

export const deleteOnePlayer = async (id:number) => {
  const index = database.findIndex((p) => p.id === id);

  if(index !== -1){
    database.splice(index, 1)
    return true
  }
  return false
}

export const findAndModifyPlayer = async (id:number, 
  statistics:statisticsModel) => {
  
    const playerIndex = database.findIndex(p => p.id === id)

    if(playerIndex !== -1){
      database[playerIndex].statistics = statistics
      
    }

    return database[playerIndex]
}
