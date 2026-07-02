export interface DummyUser {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image: string;
  password?: string;
}

export interface UsersResponse {
  users: DummyUser[];
  total: number;
  skip: number;
  limit: number;
}
