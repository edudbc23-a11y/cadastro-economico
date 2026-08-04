import { Routes } from '@angular/router';
import { judicialAccessGuard } from './core/judicial.guard';
import {
  CompanyPanelComponent,
  CompanySelectionComponent,
  ConsultationDetailComponent,
  ConsultationsHubComponent,
  HomePageComponent,
  PanelHubComponent
} from './pages/panel.pages';
import { CompanyCapabilityComponent } from './pages/capability.pages';
import { JudicialUnlockComponent, SpecialRegistrationComponent, UnifiedRegistrationComponent } from './pages/registration.pages';
import { HistoryHubComponent, HistorySectionComponent, PartnersPageComponent } from './pages/history.pages';
import { ConfigurationPageComponent, ContributorBenefitComponent, ContributorPanelComponent, ContributorRecadComponent } from './pages/contributor-config.pages';

export const routes: Routes = [
  { path: '', component: HomePageComponent, title: 'Dashboard | Cadastro Econômico' },

  { path: 'painel', component: PanelHubComponent, title: 'Painel da Empresa' },
  { path: 'painel/visualizar-empresa', component: CompanySelectionComponent, title: 'Visualizar uma empresa' },
  { path: 'painel/consultas', component: ConsultationsHubComponent, title: 'Consultas cadastrais' },
  { path: 'painel/consultas/:tipo', component: ConsultationDetailComponent, title: 'Consulta cadastral' },
  { path: 'painel/empresa/:id', component: CompanyPanelComponent, title: 'Painel da Empresa' },
  { path: 'painel/empresa/:id/:capacidade', component: CompanyCapabilityComponent, title: 'Funcionalidade do Painel' },

  { path: 'cadastro-unificado', redirectTo: 'cadastro-unificado/desbloqueio', pathMatch: 'full' },
  { path: 'cadastro-unificado/desbloqueio', component: JudicialUnlockComponent, title: 'Desbloqueio judicial' },
  { path: 'cadastro-unificado/empresa/:id/:secao', component: UnifiedRegistrationComponent, canActivate: [judicialAccessGuard], title: 'Cadastro Unificado' },
  { path: 'cadastro-unificado/especial/:tipo', component: SpecialRegistrationComponent, canActivate: [judicialAccessGuard], title: 'Cadastro Unificado' },

  { path: 'historico', component: HistoryHubComponent, title: 'Histórico e Quadro Societário' },
  { path: 'historico/empresa/:id/quadro-societario', component: PartnersPageComponent, title: 'Quadro Societário' },
  { path: 'historico/empresa/:id/:secao', component: HistorySectionComponent, title: 'Histórico' },

  { path: 'contribuinte/empresa/:id', component: ContributorPanelComponent, title: 'Painel do Contribuinte' },
  { path: 'contribuinte/empresa/:id/recadastramento/:acao', component: ContributorRecadComponent, title: 'Recadastramento' },
  { path: 'contribuinte/empresa/:id/beneficios', component: ContributorBenefitComponent, title: 'Solicitação de Benefício' },

  { path: 'configuracoes/:tipo', component: ConfigurationPageComponent, title: 'Configurações' },

  { path: 'consulta', redirectTo: 'painel/consultas/dados-cadastrais', pathMatch: 'full' },
  { path: 'cadastro', redirectTo: 'cadastro-unificado/desbloqueio', pathMatch: 'full' },
  { path: 'contribuinte', redirectTo: 'contribuinte/empresa/1', pathMatch: 'full' },
  { path: '**', redirectTo: '' }
];
