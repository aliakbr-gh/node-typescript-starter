export const roles = ["user", "admin"] as const;

export type Role = (typeof roles)[number];

export type UserRecord = {
  id: string;
  email: string;
  password_hash: string;
  role: Role;
  created_at: string;
  updated_at: string;
};

export type PublicUser = {
  id: string;
  email: string;
  role: Role;
  createdAt: string;
  updatedAt: string;
};

export const toPublicUser = (user: UserRecord): PublicUser => ({
  id: user.id,
  email: user.email,
  role: user.role,
  createdAt: user.created_at,
  updatedAt: user.updated_at
});
