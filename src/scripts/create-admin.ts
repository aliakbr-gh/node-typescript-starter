import bcrypt from "bcryptjs";
import { z } from "zod";
import { logger } from "../config/logger";
import { closeDatabase } from "../database/connection";
import { userRepository } from "../modules/users/user.repository";

const inputSchema = z.object({
  email: z.string().email().trim().toLowerCase(),
  password: z.string().min(8).max(128)
});

const [, , email, password] = process.argv;
const input = inputSchema.parse({ email, password });

const main = async () => {
  const existingUser = userRepository.findByEmail(input.email);

  if (existingUser) {
    logger.info({ email: input.email }, "Admin user already exists");
    closeDatabase();
    return;
  }

  const passwordHash = await bcrypt.hash(input.password, 12);
  const admin = userRepository.create({
    email: input.email,
    passwordHash,
    role: "admin"
  });

  logger.info({ id: admin.id, email: admin.email }, "Admin user created");
  closeDatabase();
};

void main();
