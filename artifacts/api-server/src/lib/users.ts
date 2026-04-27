import { randomBytes, scryptSync, timingSafeEqual, randomUUID } from "node:crypto";

export type User = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  passwordHash: string;
  passwordSalt: string;
  createdAt: number;
};

export type PublicUser = Omit<User, "passwordHash" | "passwordSalt">;

const usersById = new Map<string, User>();
const usersByEmail = new Map<string, string>();

function hashPassword(password: string, salt: string): string {
  return scryptSync(password, salt, 64).toString("hex");
}

export function publicUser(u: User): PublicUser {
  const { passwordHash, passwordSalt, ...rest } = u;
  void passwordHash;
  void passwordSalt;
  return rest;
}

export function findUserByEmail(email: string): User | undefined {
  const id = usersByEmail.get(email.trim().toLowerCase());
  return id ? usersById.get(id) : undefined;
}

export function findUserById(id: string): User | undefined {
  return usersById.get(id);
}

export function createUser(input: {
  name: string;
  email: string;
  phone?: string;
  password: string;
}): User {
  const email = input.email.trim().toLowerCase();
  if (usersByEmail.has(email)) {
    throw new Error("An account with this email already exists.");
  }
  const salt = randomBytes(16).toString("hex");
  const user: User = {
    id: randomUUID(),
    name: input.name.trim(),
    email,
    phone: input.phone?.trim(),
    passwordHash: hashPassword(input.password, salt),
    passwordSalt: salt,
    createdAt: Date.now(),
  };
  usersById.set(user.id, user);
  usersByEmail.set(email, user.id);
  return user;
}

export function verifyPassword(user: User, password: string): boolean {
  const candidate = hashPassword(password, user.passwordSalt);
  const a = Buffer.from(candidate, "hex");
  const b = Buffer.from(user.passwordHash, "hex");
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function listUsers(): User[] {
  return Array.from(usersById.values());
}
