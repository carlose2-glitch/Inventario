export interface UserEntity {
  id?: string
  // eslint-disable-next-line prettier/prettier
  name: string;
  // eslint-disable-next-line prettier/prettier
  username: string;
  // eslint-disable-next-line prettier/prettier
  email: string;
  // eslint-disable-next-line prettier/prettier
  password: string;
  // eslint-disable-next-line prettier/prettier
  role: string;
}

export interface LoginEntity {
  id?: string
  username: string
  password: string
}
