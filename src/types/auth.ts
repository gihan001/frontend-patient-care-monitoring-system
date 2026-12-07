export type Role = 'ADMIN' | 'DOCTOR' | 'NURSE';

export type UserStatus = 'ACTIVE' | 'INACTIVE';

export interface LoginRequest {
  usernameOrEmail: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  tokenType: string;
  userId: string;
  username: string;
  fullName: string;
  role: Role;
}

export interface AuthSession {
  token: string;
  userId: string;
  username: string;
  fullName: string;
  role: Role;
}