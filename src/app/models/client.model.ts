export type Client ={
  id: number;
  firstName: string;
  lastName: string;
  birthdate: Date;
  isActive: boolean;
}

export type ClientResponse ={
  id: number;
  firstName: string;
  lastName: string;
  birthdate: string;
  isActive: string;
}

export type PaginatedResponse<T> = {
  data: T[];
  pages: number;
  items: number;
}

export type PaginatedClientResponse = {
  data: Client[];
  pages: number;
  items: number;
}

export type CreateClientDTO = Omit<Client, 'id' | 'isActive' | 'birthdate'> & { isActive: string; birthdate: string };
export type UpdateClientDTO = Omit<Client, 'isActive' | 'birthdate'> & { isActive: string; birthdate: string };