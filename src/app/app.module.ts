import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";

import { provideHttpClient } from "@angular/common/http";
import { AppRoutingModule } from "./app-routing.module";
import { AppComponent } from "./app.component";
import { ClientsComponent } from "./clients.component";
import { HomeComponent } from "./home.component";
import { ReactiveFormsModule } from "@angular/forms";
import { CreateNewClientComponent } from './create-new-client/create-new-client.component';
import { UpdateClientComponent } from "./update-client/update-client.component";
import { ClientSearchComponent } from './client-filters/client-filters.component';
import { ModalComponent } from './modal/modal.component';

@NgModule({
  declarations: [AppComponent, ClientsComponent, HomeComponent, CreateNewClientComponent, UpdateClientComponent, ClientSearchComponent, ModalComponent],
  imports: [BrowserModule, AppRoutingModule, ReactiveFormsModule],
  providers: [provideHttpClient()],
  bootstrap: [AppComponent],
})
export class AppModule {}
