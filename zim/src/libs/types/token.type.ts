export interface Token {
  token: string;
  expiresAt: number;
}

export interface JwtOptions {
  secret: string;
  expiresIn: string;
}
