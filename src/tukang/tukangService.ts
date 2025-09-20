import { ErrorHandler } from "../config/errorHandler";
import { TukangRepository } from "./tukangRepository";
import { TukangSchema } from "./tukangSchema";
import { GetTukang, CreateTukang, UpdateTukang } from "../types/tukang";

export class TukangService {
  static async createTukang(payload: CreateTukang) {
    const userRequest = TukangSchema.CREATE.parse(payload);

    const exists = await TukangRepository.findFirst({ name: userRequest.name });
    if (exists) throw new ErrorHandler("Tukang already exists", 409);

    return await TukangRepository.create(userRequest);
  }

  static async updateTukang(payload: UpdateTukang) {
    const userRequest = TukangSchema.UPDATE.parse(payload);

    const data = await TukangRepository.findOne({ id: userRequest.id });
    if (!data) throw new ErrorHandler("Tukang not found", 404);

    return await TukangRepository.update({ id: userRequest.id }, userRequest);
  }

  static async getTukangById(id: string) {
    const userRequest = TukangSchema.GET_BY_ID.parse({ id });

    const data = await TukangRepository.findOne({ id: userRequest.id });
    if (!data) throw new ErrorHandler("Tukang not found", 404);

    return data;
  }

  static async getTukangs(payload: GetTukang) {
    const userRequest = TukangSchema.GET_TUKANG.parse(payload);
    return await TukangRepository.findMany(userRequest);
  }

  static async deleteTukang(id: string) {
    const userRequest = TukangSchema.DELETE.parse({ id });

    const data = await TukangRepository.findOne({ id: userRequest.id });
    if (!data) throw new ErrorHandler("Tukang not found", 404);

    return await TukangRepository.delete({ id: userRequest.id });
  }
}
