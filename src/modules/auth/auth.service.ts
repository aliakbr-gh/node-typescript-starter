import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { env } from "../../config/env";
import { AppError } from "../../shared/app-error";
import { toPublicUser, type PublicUser, type Role } from "../users/user.model";
import { userRepository } from "../users/user.repository";

type TokenPayload = {
  sub: string;
  email: string;
  role: Role;
};

type AuthResult = {
  user: PublicUser;
  token: string;
};

const signAccessToken = (payload: TokenPayload): string =>
  jwt.sign(payload, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN as jwt.SignOptions["expiresIn"]
  });

export const authService = {
  async register(email: string, password: string): Promise<AuthResult> {
    const existingUser = userRepository.findByEmail(email);

    if (existingUser) {
      throw new AppError(409, "EMAIL_ALREADY_REGISTERED", "Email is already registered");
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = userRepository.create({ email, passwordHash });

    return {
      user: toPublicUser(user),
      token: signAccessToken({
        sub: user.id,
        email: user.email,
        role: user.role
      })
    };
  },

  async login(email: string, password: string): Promise<AuthResult> {
    const user = userRepository.findByEmail(email);

    if (!user) {
      throw new AppError(401, "INVALID_CREDENTIALS", "Invalid email or password");
    }

    const passwordMatches = await bcrypt.compare(password, user.password_hash);

    if (!passwordMatches) {
      throw new AppError(401, "INVALID_CREDENTIALS", "Invalid email or password");
    }

    return {
      user: toPublicUser(user),
      token: signAccessToken({
        sub: user.id,
        email: user.email,
        role: user.role
      })
    };
  },

  getCurrentUser(userId: string): PublicUser {
    const user = userRepository.findById(userId);

    if (!user) {
      throw new AppError(401, "UNAUTHENTICATED", "Authenticated user no longer exists");
    }

    return toPublicUser(user);
  }
};
