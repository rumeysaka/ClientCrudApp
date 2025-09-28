# Gerimedica Frontend Assignment

This project is an Angular application built with **Angular CLI v19.2.0**.  
The goal of this assignment was to implement and improve client management features (CRUD, filtering, validations, UI/UX) using a mock API powered by `json-server`.

 <h3>Improvements Implemented</h3>
      <p>
        The following improvements have been made:
      </p>
      <ul>
        <li>Edit functionality for clients</li>
        <li>Delete functionality for clients</li>
        <li>
          Search functionality via search box (client-side filtering due
          to json-server limitations with regexp queries)
        </li>
        <li>Filter clients by isActive checkbox</li>
        <li>Validations for form inputs</li>
        <li>Unit tests for the main actions (add, edit, delete, filter, search)</li>
        <li>Beautified the client list with improved UI/UX</li>
        <li>Pagination support for better client list navigation</li>
        <li>Replaced deprecated HttpClientModule with provideHttpClient</li>
        <li>
          Added client-side mappings for birthdate and isActive fields
          (since direct DB changes were not possible)
        </li>
        <li>
          General refactoring to remove messy/buggy parts and improve
          maintainability
        </li>
      </ul>
## 🚀 Getting Started

### Install Dependencies

Before running the project, make sure to install the necessary packages:

P.S: You need to have the latest versions of Node.js and npm installed on your machine.

```bash
npm install
```

### Start the Development Server

To run the application locally, use the following command:

```bash
npm start
```

This will launch the app at [http://localhost:4200](http://localhost:4200). The development server supports hot-reloading, so any changes to the source files will automatically refresh the browser.

The mock API server is also available at [http://localhost:3000](http://localhost:3000), with endpoints powered by `db.json` file.

## 🧪 Running Tests

To execute unit tests using Jest test runner, run:

```bash
npm test
```

## 📡 API Routes

The mock API routes (powered by `db.json`) include the following:

### Client Routes

```http
GET     /clients
GET     /clients/:id
POST    /clients
PUT     /clients/:id
DELETE  /clients/:id
```

## 📚 Additional Resources

- Usefull example about [JSON-Server](https://jsonplaceholder.typicode.com/)
