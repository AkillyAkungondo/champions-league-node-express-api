import * as HttpResponse from "../utils/http-helper";
import * as PlayerRepositories from "../repositories/players-repository";
import { playerModel } from "../models/player-model";
import { statisticsModel } from "../models/statistics-model";


export const getPlayerData = async () => {
  const data = await PlayerRepositories.findAllPlayers();
  let response = null;
  if (data) {
    response = await HttpResponse.ok(data);
  } else {
    response = await HttpResponse.noContent();
  }

  return response;
};

export const getPlayerByIDService = async (id: number) => {
  const data = await PlayerRepositories.findPlayerByID(id);
  let response = null;
  if (data) {
    response = await HttpResponse.ok(data);
  } else {
    response = await HttpResponse.noContent();
  }
  return response;
};

export const createPlayerService = async (player: playerModel) => {
  // 1. Checa se veio algum valor
  if (!player || Object.keys(player).length === 0) {
    // 3. Se não veio, retorna 400
    console.log("badrequest");
    return HttpResponse.badRequest();
  }

  // 2. Se veio, insere o jogador
  await PlayerRepositories.insertPlayer(player);
  return HttpResponse.created();
};

export const deletePlayerService = async (id: number) => {
  let response = null;
  const isDeleted = await PlayerRepositories.deleteOnePlayer(id);

  if(isDeleted){
response = await HttpResponse.ok({ message: "deleted" });
  }else{
    response = await HttpResponse.badRequest();
  }

  
  return response;
};

export const updatePlayerService = async (id:number,
  statistics:statisticsModel) => {
 const data = await PlayerRepositories.findAndModifyPlayer(id,statistics)

 if (!data || Object.keys(data).length === 0) {
    // 3. Se não veio, retorna 400
    console.log("badrequest");
    return HttpResponse.badRequest();
  }
const response = await HttpResponse.ok(data) 
return response
}