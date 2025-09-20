// DTO untuk Auth (login/register)

export type Register = {
  name: string;
  email: string;
  password: string;
  phone?: string;
};

export type Login = {
  email: string;
  password: string;
};
