import { TestBed } from "@angular/core/testing";
import {
  HttpTestingController,
  provideHttpClientTesting,
} from "@angular/common/http/testing";
import { provideHttpClient } from "@angular/common/http";
import { ClientService } from "./client.service";
import {
  Client,
  CreateClientDTO,
  UpdateClientDTO,
} from "./models/client.model";

describe("ClientService", () => {
  let service: ClientService;
  let httpMock: HttpTestingController;

  const mockClients: Client[] = [
    {
      id: 1,
      firstName: "John",
      lastName: "Doe",
      birthdate: new Date("1990-01-01"),
      isActive: true,
    },
    {
      id: 2,
      firstName: "Jane",
      lastName: "Smith",
      birthdate: new Date("1985-05-15"),
      isActive: false,
    },
    {
      id: 3,
      firstName: "Bob",
      lastName: "Johnson",
      birthdate: new Date("1992-12-03"),
      isActive: true,
    },
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ClientService,
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    service = TestBed.inject(ClientService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  describe("getClients", () => {
    it("should retrieve all clients when no filter is provided", () => {
      const mockResponse = [
        { ...mockClients[0], isActive: "true" },
        { ...mockClients[1], isActive: false },
        { ...mockClients[2], isActive: true },
      ];

      service.getClients().subscribe((clientResponse) => {
        expect(clientResponse.data).toHaveLength(3);
        expect(clientResponse.data[0].isActive).toBe(true);
        expect(clientResponse.data[1].isActive).toBe(false);
        expect(clientResponse.data[2].isActive).toBe(true);
      });

      const req = httpMock.expectOne(
        "http://localhost:3000/clients?_page=1&_per_page=10"
      );
      expect(req.request.method).toBe("GET");
      expect(req.request.params.keys().length).toBe(2);
      req.flush(mockResponse);
    });

    it('should retrieve all clients when filter is "all"', () => {
      service.getClients("all").subscribe((clients) => {
        expect(clients).toHaveLength(3);
      });

      const req = httpMock.expectOne(
        "http://localhost:3000/clients?_page=1&_per_page=10"
      );
      expect(req.request.method).toBe("GET");
      expect(req.request.params.keys().length).toBe(2);
      req.flush(mockClients);
    });

    it('should retrieve active clients when filter is "active"', () => {
      const activeClients = mockClients.filter((client) => client.isActive);

      service.getClients("active").subscribe((clientResponse) => {
        expect(clientResponse.data).toHaveLength(activeClients.length);
        expect(clientResponse.data.every((client) => client.isActive)).toBe(
          true
        );
      });

      const req = httpMock.expectOne(
        "http://localhost:3000/clients?_page=1&_per_page=10&isActive=true"
      );
      expect(req.request.method).toBe("GET");
      req.flush(activeClients);
    });

    it('should retrieve inactive clients when filter is "inactive"', () => {
      const inactiveClients = mockClients.filter((client) => !client.isActive);

      service.getClients("inactive").subscribe((clientResponse) => {
        expect(clientResponse.data).toHaveLength(inactiveClients.length);
        expect(clientResponse.data.every((client) => !client.isActive)).toBe(
          true
        );
      });

      const req = httpMock.expectOne(
        "http://localhost:3000/clients?_page=1&_per_page=10&isActive=false"
      );
      expect(req.request.method).toBe("GET");
      req.flush(inactiveClients);
    });
  });

  describe("createClient", () => {
    it("should create a new client successfully", () => {
      const newClient: CreateClientDTO = {
        firstName: "Alice",
        lastName: "Williams",
        birthdate: "1988-07-20",
        isActive: "true",
      };

      const createdClient: Client = {
        ...newClient,
        isActive: newClient.isActive === "true",
        birthdate: new Date(newClient.birthdate),
        id: 4,
      };

      service.createClient(newClient).subscribe((client) => {
        expect(client).toEqual(createdClient);
        expect(client.id).toBe(4);
        expect(client.firstName).toBe("Alice");
        expect(client.lastName).toBe("Williams");
        expect(client.birthdate).toBe("1988-07-20");
        expect(client.isActive).toBe("true");
      });

      const req = httpMock.expectOne("http://localhost:3000/clients/");
      expect(req.request.method).toBe("POST");
      expect(req.request.body).toEqual(newClient);
      req.flush(createdClient);
    });

    it("should create an inactive client successfully", () => {
      const newClient: CreateClientDTO = {
        firstName: "Charlie",
        lastName: "Brown",
        birthdate: "1995-03-10",
        isActive: "false",
      };

      const createdClient: Client = {
        ...newClient,
        isActive: newClient.isActive === "true",
        id: 5,
        birthdate: new Date(newClient.birthdate),
      };

      service.createClient(newClient).subscribe((client) => {
        expect(client.isActive).toBe(false);
      });

      const req = httpMock.expectOne("http://localhost:3000/clients/");
      expect(req.request.method).toBe("POST");
      req.flush(createdClient);
    });
  });

  describe("removeClient", () => {
    it("should remove a client successfully", () => {
      const clientId = mockClients[0].id;
      const removedClient = mockClients[0];

      service.removeClient(clientId).subscribe((client) => {
        expect(client).toEqual(removedClient);
      });

      const req = httpMock.expectOne(
        `http://localhost:3000/clients/${clientId}`
      );
      expect(req.request.method).toBe("DELETE");
      req.flush(removedClient);
    });
  });

  describe("updateClient", () => {
    it("should update a client successfully", () => {
      const updatedClient: UpdateClientDTO = {
        id: 1,
        firstName: "John Updated",
        lastName: "Doe Updated",
        birthdate: "1990-01-01",
        isActive: "false",
      };

      service.updateClient(updatedClient).subscribe((client) => {
        expect(client).toEqual(updatedClient);
        expect(client.firstName).toBe("John Updated");
        expect(client.lastName).toBe("Doe Updated");
        expect(client.isActive).toBe(false);
      });

      const req = httpMock.expectOne(
        `http://localhost:3000/clients/${updatedClient.id}`
      );
      expect(req.request.method).toBe("PUT");
      expect(req.request.body).toEqual(updatedClient);
      req.flush(updatedClient);
    });

    it("should update client status from inactive to active", () => {
      const updatedClient: UpdateClientDTO = {
        ...mockClients[1],
        birthdate: mockClients[1].birthdate.toISOString().split("T")[0],
        isActive: mockClients[1].isActive ? "false" : "true",
      };

      service.updateClient(updatedClient).subscribe((client) => {
        expect(client.isActive).toBe(!!mockClients[1].isActive);
        expect(client.id).toBe(mockClients[1].id);
      });

      const req = httpMock.expectOne(
        `http://localhost:3000/clients/${updatedClient.id}`
      );
      expect(req.request.method).toBe("PUT");
      req.flush(updatedClient);
    });
  });
});
