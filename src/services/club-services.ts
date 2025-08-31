import * as repo from "../repositories/clubs-repository";
import * as HttpResponse from "../utils/http-helper";

export const getClubService = async () => {
      const data = await repo.findAllClubs() 
const response = await HttpResponse.ok(data);

return response
}