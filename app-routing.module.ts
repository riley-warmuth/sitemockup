import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HomeComponent } from './pages/home/home.component';
import { CmdbApplicationsListComponent } from './pages/cmdb/cmdb-applications-list.component';
import { CmdbApplicationDetailsComponent } from './pages/cmdb/cmdb-application-details.component';
import { CmdbServersListComponent } from './pages/cmdb/cmdb-servers-list.component';

import { DatadogHostsListComponent } from './pages/datadog/datadog-hosts-list.component';
import { AwsAccountsListComponent } from './pages/datadog/aws-accounts-list.component';

import { SplunkMappingsListComponent } from './pages/splunk/splunk-mappings-list.component';

import { QueryConsoleComponent } from './pages/query/query-console.component';
import { AdminComponent } from './pages/admin/admin.component';

const routes: Routes = [
  { path: 'home', component: HomeComponent },
  { path: 'cmdb/applications', component: CmdbApplicationsListComponent },
  { path: 'cmdb/applications/:id', component: CmdbApplicationDetailsComponent },
  { path: 'cmdb/servers', component: CmdbServersListComponent },
  { path: 'datadog/hosts', component: DatadogHostsListComponent },
  { path: 'datadog/aws-accounts', component: AwsAccountsListComponent },
  { path: 'splunk/mappings', component: SplunkMappingsListComponent },
  { path: 'query', component: QueryConsoleComponent },
  { path: 'admin', component: AdminComponent },
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: '**', redirectTo: '/home' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}