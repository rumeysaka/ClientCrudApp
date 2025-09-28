import { HttpClient, HttpParams } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { map } from 'rxjs/operators';
import { Client, ClientResponse, CreateClientDTO, PaginatedResponse, UpdateClientDTO } from "./models/client.model";

@Injectable({
  providedIn: 'root'
})
export class ClientService {
  constructor(protected http: HttpClient) {}

  getClients(statusFilter?: string, page: number = 1, perPage: number = 10) {
    let params = new HttpParams();
    params = params.set('_page', page.toString());
    params = params.set('_per_page', perPage.toString());

    if (statusFilter && statusFilter !== 'all') {
      const isActive = statusFilter === 'active';
      params = params.set('isActive', isActive.toString());
    }

    return this.http
      .get<PaginatedResponse<ClientResponse>>("http://localhost:3000/clients", { params })
      .pipe(
        map((response) => ({
          data: response.data.map((client) => this.mapClientResponseToClient(client)),
          pages: response.pages,
          items: response.items
        }))
      );
  }

  createClient(client: CreateClientDTO) {
    client.isActive = client.isActive ? 'true' : 'false';
    return this.http.post<ClientResponse>("http://localhost:3000/clients/", client).pipe(
      map((client) => this.mapClientResponseToClient(client))
    );
  }

  removeClient(clientId: number) {
    return this.http.delete<ClientResponse>(`http://localhost:3000/clients/${clientId}`).pipe(
      map((client) => this.mapClientResponseToClient(client))
    );
  }

  updateClient(client: UpdateClientDTO) {
    client.isActive = client.isActive ? 'true' : 'false';
    return this.http.put<ClientResponse>(`http://localhost:3000/clients/${client.id}`, client).pipe(
      map((client) => this.mapClientResponseToClient(client))
    );
  }

  mapClientResponseToClient(clientResponse: ClientResponse): Client {
    return {
      ...clientResponse,
      birthdate: new Date(clientResponse.birthdate),
      isActive: clientResponse.isActive === 'true'
    };
  }
}
