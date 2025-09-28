import { Component } from "@angular/core";

@Component({
  selector: "app-clients",
  template: `
    <div class="home">
      <p>The following improvements have been made:</p>
      <ul>
        <li>Edit functionality for clients</li>
        <li>Delete functionality for clients</li>
        <li>
          Search functionality via search box (client-side filtering due to
          json-server limitations with regexp queries)
        </li>
        <li>Filter clients by isActive checkbox</li>
        <li>Validations for form inputs</li>
        <li>
          Unit tests created for the main actions (add, edit, delete, filter,
          search)
        </li>
        <li>Beautified the client list with improved UI/UX</li>
        <li>Pagination support for better client list navigation</li>
        <li>Replaced deprecated HttpClientModule with provideHttpClient</li>
        <li>
          Added client-side mappings for birthdate and isActive fields (since
          direct DB changes were not possible)
        </li>
        <li>
          General refactoring to remove messy/buggy parts and improve
          maintainability
        </li>
      </ul>
    </div>
  `,
  standalone: false,
  styles: [
    `
      .home {
        width: 760px;
        max-width: 80%;
        margin: 0 auto;
        padding: 16px;
        line-height: 1.7;
        text-align: center;
        font-size: 12px;
      }

      li,
      p {
        text-align: left;
      }
    `,
  ],
})
export class HomeComponent {}
