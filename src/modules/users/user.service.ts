import { AppError } from "../../shared/app-error";
import { toPublicUser, type PublicUser } from "./user.model";
import { userRepository } from "./user.repository";

export const userService = {
  listUsers(limit = 50, offset = 0): PublicUser[] {
    return userRepository.findMany({ limit, offset }).map(toPublicUser);
  },

  getUserById(id: string): PublicUser {
    const user = userRepository.findById(id);

    if (!user) {
      throw new AppError(404, "USER_NOT_FOUND", "User not found");
    }

    return toPublicUser(user);
  }
};
