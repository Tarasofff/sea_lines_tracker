export interface UserCredentials {
  username: string;
  password: string;
}

export enum UserRoles {
  APP = 'app',
  YANG_MING_API = 'yang_ming_api',
}

export type UserRoleValue = (typeof UserRoles)[keyof typeof UserRoles];
