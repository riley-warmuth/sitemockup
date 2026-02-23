import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { AppComponent } from './app.component';

import { NavbarComponent } from './shared/navbar/navbar.component';
import { SidebarComponent } from './shared/sidebar/sidebar.component';

import { HomeComponent } from './pages/home/home.component';
import { CmdbApplicationsListComponent } from './pages/cmdb/cmdb-applications-list.component';
import { CmdbApplicationDetailsComponent } from './pages/cmdb/cmdb-application-details.component';
import { CmdbServersListComponent } from './pages/cmdb/cmdb-servers-list.component';

import { DatadogHostsListComponent } from './pages/datadog/datadog-hosts-list.component';
import { AwsAccountsListComponent } from './pages/datadog/aws-accounts-list.component';

import { SplunkMappingsListComponent } from './pages/splunk/splunk-mappings-list.component';

import { QueryConsoleComponent } from './pages/query/query-console.component';
import { AdminComponent } from './pages/admin/admin.component';

import { AppRoutingModule } from './app-routing.module';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    SidebarComponent,
    HomeComponent,
    CmdbApplicationsListComponent,
    CmdbApplicationDetailsComponent,
    CmdbServersListComponent,
    DatadogHostsListComponent,
    AwsAccountsListComponent,
    SplunkMappingsListComponent,
    QueryConsoleComponent,
    AdminComponent
  ],
  imports: [
    BrowserModule,
    RouterModule,
    AppRoutingModule
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}