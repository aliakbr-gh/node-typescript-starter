import { randomUUID } from "node:crypto";
import { db } from "../../database/connection";
import type { Pagination } from "../../shared/types";
import type { Role, UserRecord } from "./user.model";

type CreateUserInput = {
  email: string;
  passwordHash: string;
  role?: Role;
};

const insertUser = db.prepare<CreateUserInput & { id: string }>(`
  INSERT INTO users (id, email, password_hash, role)
  VALUES (@id, @email, @passwordHash, @role)
  RETURNING id, email, password_hash, role, created_at, updated_at
`);

const findByEmailStatement = db.prepare<string>(`
  SELECT id, email, password_hash, role, created_at, updated_at
  FROM users
  WHERE email = ?
`);

const findByIdStatement = db.prepare<string>(`
  SELECT id, email, password_hash, role, created_at, updated_at
  FROM users
  WHERE id = ?
`);

const findManyStatement = db.prepare<Pagination>(`
  SELECT id, email, password_hash, role, created_at, updated_at
  FROM users
  ORDER BY created_at DESC
  LIMIT @limit OFFSET @offset
`);

export const userRepository = {
  create(input: CreateUserInput): UserRecord {
    return insertUser.get({
      id: randomUUID(),
      email: input.email.toLowerCase(),
      passwordHash: input.passwordHash,
      role: input.role ?? "user"
    }) as UserRecord;
  },

  findByEmail(email: string): UserRecord | undefined {
    return findByEmailStatement.get(email.toLowerCase()) as UserRecord | undefined;
  },

  findById(id: string): UserRecord | undefined {
    return findByIdStatement.get(id) as UserRecord | undefined;
  },

  findMany(pagination: Pagination): UserRecord[] {
    return findManyStatement.all(pagination) as UserRecord[];
  }
};
