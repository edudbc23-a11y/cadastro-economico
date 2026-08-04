import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Event as RouterEvent, NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { PrototypeStore, Profile } from './core/prototype.store';
import { IconComponent } from './shared-icon.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive, IconComponent],
  template: `
    <div class="app-shell">
      <header class="topbar">
        <div class="topbar-left">
          <button class="top-icon-button" (click)="sidebarOpen = !sidebarOpen" aria-label="Abrir menu"><app-icon name="menu"/></button>
          <a class="stm-brand" routerLink="/">STM</a>
        </div>
        <div class="topbar-actions">
          <span class="demo-pill">PROTÓTIPO · DADOS FICTÍCIOS</span>
          <button class="top-icon-button" aria-label="Calendário"><app-icon name="calendar"/></button>
          <button class="top-icon-button" aria-label="Notificações"><app-icon name="bell"/></button>
          <button class="top-icon-button" aria-label="Usuário"><app-icon name="user"/></button>
        </div>
      </header>

      <aside class="sidebar" [class.closed]="!sidebarOpen">
        <div class="side-card">
          <div class="side-section-label">HOME</div>
          <a class="side-link" routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}">
            <app-icon name="home"/><span>Dashboard</span>
          </a>

          <div class="side-section-heading">CADASTRO ECONÔMICO</div>

          <button class="side-group-toggle" (click)="panelMenuOpen = !panelMenuOpen">
            <span><app-icon name="building"/>Painel da Empresa</span><app-icon [name]="panelMenuOpen ? 'chevron-up' : 'chevron-down'"/>
          </button>
          <div class="side-submenu" *ngIf="panelMenuOpen">
            <a routerLink="/painel" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}">Início</a>
            <a routerLink="/painel/visualizar-empresa" routerLinkActive="active">Visualizar uma empresa</a>
            <a routerLink="/painel/consultas" routerLinkActive="active">Consultas cadastrais</a>
            <a [routerLink]="companyPanelPath()" routerLinkActive="active">Resumo da empresa atual</a>
            <a [routerLink]="companyCapabilityPath('credenciamento')" routerLinkActive="active">Credenciamento</a>
            <a [routerLink]="companyCapabilityPath('situacao')" routerLinkActive="active">Situação cadastral e fiscal</a>
            <a [routerLink]="companyCapabilityPath('pendencias')" routerLinkActive="active">Pendências</a>
            <a [routerLink]="companyCapabilityPath('ocorrencias')" routerLinkActive="active">Ocorrências</a>
            <a [routerLink]="companyCapabilityPath('regimes')" routerLinkActive="active">Regimes</a>
            <a [routerLink]="companyCapabilityPath('vinculos')" routerLinkActive="active">Vínculos</a>
            <a [routerLink]="companyCapabilityPath('recadastramento')" routerLinkActive="active">Recadastramento</a>
            <a [routerLink]="companyCapabilityPath('beneficios')" routerLinkActive="active">Benefícios</a>
          </div>

          <button class="side-group-toggle" (click)="registrationMenuOpen = !registrationMenuOpen">
            <span><app-icon name="document"/>Cadastro Unificado</span><app-icon [name]="registrationMenuOpen ? 'chevron-up' : 'chevron-down'"/>
          </button>
          <div class="side-submenu" *ngIf="registrationMenuOpen">
            <button (click)="openRegistration('dados-gerais')">Dados gerais</button>
            <button (click)="openRegistration('enderecos')">Endereço e correspondência</button>
            <button (click)="openRegistration('contatos')">Contatos</button>
            <button (click)="openRegistration('atividades')">Objeto social e atividades</button>
            <button (click)="openRegistration('responsaveis')">Responsáveis</button>
            <button (click)="openRegistration('integrantes')">Integrantes</button>
            <button (click)="openRegistration('funcionamento')">Área e funcionamento</button>
            <button (click)="openRegistration('dados-fiscais')">Dados fiscais</button>
            <button (click)="openRegistration('situacao-cadastral')">Situação cadastral</button>
            <button (click)="openSpecialRegistration('novo-contribuinte')">Novo contribuinte</button>
            <button (click)="openSpecialRegistration('nao-estabelecido')">Não estabelecido</button>
            <button (click)="openSpecialRegistration('subunidade')">Subunidades</button>
            <button (click)="openSpecialRegistration('extra-cadastro')">Extra Cadastro</button>
            <button (click)="openSpecialRegistration('correcao-sem-cpf-cnpj')">Correção sem CPF/CNPJ</button>
            <a routerLink="/cadastro-unificado/desbloqueio" routerLinkActive="active">Desbloqueio judicial</a>
          </div>

          <button class="side-group-toggle" (click)="historyMenuOpen = !historyMenuOpen">
            <span><app-icon name="history"/>Histórico e Quadro Societário</span><app-icon [name]="historyMenuOpen ? 'chevron-up' : 'chevron-down'"/>
          </button>
          <div class="side-submenu" *ngIf="historyMenuOpen">
            <a routerLink="/historico" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}">Início</a>
            <a [routerLink]="historyPath('cadastro')" routerLinkActive="active">Histórico cadastral</a>
            <a [routerLink]="historyPath('operacoes')" routerLinkActive="active">Histórico de operações</a>
            <a [routerLink]="historyPath('objeto-social')" routerLinkActive="active">Histórico do objeto social</a>
            <a [routerLink]="historyPath('quadro-societario')" routerLinkActive="active">Quadro societário</a>
            <a [routerLink]="historyPath('auditoria-judicial')" routerLinkActive="active">Auditoria judicial</a>
          </div>

          <div class="side-divider"></div>

          <button class="side-group-toggle compact" (click)="switchProfile('prefeitura')" [class.current-profile]="store.profile() === 'prefeitura'">
            <span><app-icon name="building"/>Prefeitura</span><app-icon name="chevron-right"/>
          </button>
          <button class="side-group-toggle compact" (click)="switchProfile('contribuinte')" [class.current-profile]="store.profile() === 'contribuinte'">
            <span><app-icon name="user"/>Contribuinte</span><app-icon name="chevron-right"/>
          </button>

          <button class="side-group-toggle compact" (click)="settingsMenuOpen = !settingsMenuOpen">
            <span><app-icon name="settings"/>Configurações</span><app-icon [name]="settingsMenuOpen ? 'chevron-up' : 'chevron-down'"/>
          </button>
          <div class="side-submenu" *ngIf="settingsMenuOpen">
            <a routerLink="/configuracoes/tabelas-gerais">Tabelas gerais</a>
            <a routerLink="/configuracoes/configuracao-natureza-juridica">Configuração de natureza jurídica</a>
            <a routerLink="/configuracoes/tipo-logradouro">Tipo de logradouro</a>
            <a routerLink="/configuracoes/natureza-juridica">Natureza jurídica</a>
            <a routerLink="/configuracoes/orgao-registro">Órgão de registro</a>
            <a routerLink="/configuracoes/cbo">Manutenção de CBO</a>
            <a routerLink="/configuracoes/parametros-processo">Parâmetros de processo</a>
            <a routerLink="/configuracoes/mensagens">Mensagens de sistema</a>
            <a routerLink="/configuracoes/iss-fixo">Manutenção ISS Fixo</a>
          </div>
        </div>
      </aside>

      <main class="main-content" [class.full]="!sidebarOpen">
        <router-outlet></router-outlet>
      </main>

      <footer class="app-footer" [class.full]="!sidebarOpen">
        <span>© 2026 Prefeitura Municipal de São Luís · SEMFAZ</span>
        <span>Protótipo funcional para validação de requisitos</span>
      </footer>

      <div class="toast" *ngIf="store.toast()">{{ store.toast() }}</div>
    </div>
  `
})
export class AppComponent {
  readonly store = inject(PrototypeStore);
  private readonly router = inject(Router);

  sidebarOpen = true;
  panelMenuOpen = true;
  registrationMenuOpen = false;
  historyMenuOpen = false;
  settingsMenuOpen = false;

  constructor() {
    this.router.events.pipe(filter((event: RouterEvent): event is NavigationEnd => event instanceof NavigationEnd)).subscribe((navigation: NavigationEnd) => {
      const url = navigation.urlAfterRedirects;
      const insideRegistration = url.startsWith('/cadastro-unificado/empresa/') || url.startsWith('/cadastro-unificado/especial/') || url.startsWith('/cadastro-unificado/desbloqueio');
      if (!insideRegistration) this.store.resetJudicialSession();
    });
  }

  companyPanelPath(): Array<string | number> {
    return ['/painel/empresa', this.store.selectedCompanyId()];
  }

  companyCapabilityPath(capability: string): Array<string | number> {
    return ['/painel/empresa', this.store.selectedCompanyId(), capability];
  }

  historyPath(section: string): Array<string | number> {
    return ['/historico/empresa', this.store.selectedCompanyId(), section];
  }

  openRegistration(section: string): void {
    const redirect = `/cadastro-unificado/empresa/${this.store.selectedCompanyId()}/${section}`;
    this.store.beginJudicialFlow(redirect);
    void this.router.navigate(['/cadastro-unificado/desbloqueio'], { queryParams: { redirect } });
  }

  openSpecialRegistration(section: string): void {
    const redirect = `/cadastro-unificado/especial/${section}`;
    this.store.beginJudicialFlow(redirect);
    void this.router.navigate(['/cadastro-unificado/desbloqueio'], { queryParams: { redirect } });
  }

  switchProfile(profile: Profile): void {
    this.store.setProfile(profile);
    void this.router.navigate([profile === 'prefeitura' ? '/painel' : `/contribuinte/empresa/${this.store.selectedCompanyId()}`]);
  }
}
