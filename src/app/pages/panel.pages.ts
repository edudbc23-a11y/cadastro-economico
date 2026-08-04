import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, ParamMap, Router, RouterLink } from '@angular/router';
import { Company, PrototypeStore } from '../core/prototype.store';
import { IconComponent } from '../shared-icon.component';

@Component({
  standalone: true,
  selector: 'app-home-page',
  imports: [CommonModule, RouterLink, IconComponent],
  template: `
    <div class="breadcrumbs"><app-icon name="home"/><strong>Dashboard</strong></div>
    <section class="welcome-card">
      <div>
        <span class="small-kicker">NOVO CADASTRO ECONÔMICO</span>
        <h1>Protótipo completo para validação</h1>
        <p>Navegue pelos hubs, teste os dados fictícios e valide o destino das funcionalidades existentes sem conexão com os sistemas reais.</p>
        <div class="button-row"><a class="btn primary" routerLink="/painel"><app-icon name="building"/>Abrir Painel da Empresa</a><a class="btn outline light" routerLink="/contribuinte/empresa/1"><app-icon name="user"/>Visão do contribuinte</a></div>
      </div>
      <div class="welcome-symbol"><app-icon name="layers"/></div>
    </section>
    <section class="dashboard-grid three">
      <a class="dashboard-option" routerLink="/painel"><span class="round-icon"><app-icon name="building"/></span><strong>Painel da Empresa</strong><small>Visualização individual e consultas envolvendo várias empresas.</small></a>
      <a class="dashboard-option" routerLink="/cadastro-unificado/desbloqueio"><span class="round-icon"><app-icon name="document"/></span><strong>Cadastro Unificado</strong><small>Entrada obrigatória pelo registro de desbloqueio judicial.</small></a>
      <a class="dashboard-option" routerLink="/historico"><span class="round-icon"><app-icon name="history"/></span><strong>Histórico e Quadro Societário</strong><small>Rastreabilidade cadastral, operacional, societária e judicial.</small></a>
    </section>
    <section class="prototype-card demo-data-card">
      <div><span class="round-icon small"><app-icon name="database"/></span><div><strong>{{ store.companies().length }} empresas fictícias disponíveis</strong><p>Os dados ficam salvos no navegador durante a demonstração.</p></div></div>
      <button class="btn outline" (click)="store.resetDemoData()"><app-icon name="refresh"/>Restaurar dados fictícios</button>
    </section>
  `
})
export class HomePageComponent {
  readonly store = inject(PrototypeStore);
}

@Component({
  standalone: true,
  selector: 'app-panel-hub',
  imports: [CommonModule, RouterLink, IconComponent],
  template: `
    <div class="breadcrumbs"><span>Cadastro Econômico</span><app-icon name="chevron-right"/><strong>Painel da Empresa</strong></div>
    <div class="page-top-row">
      <div><h1 class="page-title">Painel da Empresa</h1><p class="page-subtitle">Escolha como deseja acessar as informações do Cadastro Econômico.</p></div>
      <div class="selected-context"><span>Empresa atual</span><strong>{{ store.selectedCompany.nomeFantasia }}</strong><small>{{ store.selectedCompany.cnpj }}</small></div>
    </div>

    <section class="hub-choice-grid">
      <a class="hub-choice-card p-shadow-2" routerLink="/painel/visualizar-empresa">
        <span class="hub-choice-icon"><app-icon name="building"/></span>
        <div><span class="choice-kicker">CONSULTA INDIVIDUAL</span><h2>Visualizar uma empresa</h2><p>Localize uma empresa, pessoa ou imóvel e acesse o resumo, os dados cadastrais e os fluxos vinculados ao cadastro selecionado.</p></div>
        <span class="choice-arrow"><app-icon name="chevron-right"/></span>
      </a>

      <a class="hub-choice-card p-shadow-2" routerLink="/painel/consultas">
        <span class="hub-choice-icon secondary"><app-icon name="search"/></span>
        <div><span class="choice-kicker">CONSULTAS CADASTRAIS</span><h2>Consultar várias empresas</h2><p>Acesse consultas de dados cadastrais, raiz do CNPJ, CNAE × atividade e as capacidades antigas que ainda estão em levantamento.</p></div>
        <span class="choice-arrow"><app-icon name="chevron-right"/></span>
      </a>
    </section>

    <section class="prototype-card mapping-summary">
      <h2 class="card-heading"><app-icon name="info"/>Integração definida</h2>
      <p>A antiga <strong>Consulta Unificada deixa de existir como tela independente</strong>. A pesquisa de uma empresa e as consultas de várias empresas passam a fazer parte deste hub.</p>
    </section>
  `
})
export class PanelHubComponent {
  readonly store = inject(PrototypeStore);
}

@Component({
  standalone: true,
  selector: 'app-company-selection',
  imports: [CommonModule, FormsModule, RouterLink, IconComponent],
  template: `
    <div class="breadcrumbs"><span>Cadastro Econômico</span><app-icon name="chevron-right"/><span>Painel da Empresa</span><app-icon name="chevron-right"/><strong>Visualizar uma empresa</strong></div>
    <div class="page-top-row"><div><h1 class="page-title">Selecionar Empresa / Imóvel</h1><p class="page-subtitle">Identifique o cadastro que será mantido como contexto da navegação.</p></div><a class="btn outline" routerLink="/painel">Voltar ao início do painel</a></div>

    <section class="prototype-card presearch-card">
      <aside class="help-panel"><span class="round-icon"><app-icon name="info"/></span><h3>Ajuda</h3><p>Após selecionar um resultado, o sistema abrirá o Painel da Empresa e os subcaminhos utilizarão o cadastro escolhido.</p></aside>
      <div class="presearch-content">
        <h2 class="card-heading"><app-icon name="search"/>Selecionar Empresa / Imóvel</h2>
        <div class="presearch-grid">
          <label class="field-group"><span>CNPJ / CPF</span><input [(ngModel)]="documento" placeholder="00.000.000/0000-00"></label>
          <label class="field-group"><span>Inscrição Municipal</span><input [(ngModel)]="inscricao" placeholder="00000000"></label>
          <label class="field-group field-span-2"><span>Razão Social / Nome</span><input [(ngModel)]="nome" placeholder="Digite a razão social ou nome"></label>
          <label class="field-group"><span>Nome Fantasia</span><input [(ngModel)]="fantasia" placeholder="Digite o nome fantasia"></label>
          <label class="field-group"><span>Bairro</span><input [(ngModel)]="bairro" placeholder="Digite o bairro"></label>
        </div>
        <div class="panel-actions end-only"><button class="btn outline" (click)="clear()"><app-icon name="refresh"/>Limpar</button><button class="btn primary"><app-icon name="search"/>Consultar</button></div>
      </div>
    </section>

    <section class="prototype-card results-panel">
      <div class="card-title-row"><h2 class="card-heading"><app-icon name="list"/>Resultados encontrados</h2><span class="result-count">{{ results().length }} resultados</span></div>
      <div class="data-table-wrap"><table class="data-table"><thead><tr><th>CPF/CNPJ</th><th>Inscrição Municipal</th><th>Razão Social / Nome</th><th>Tipo</th><th>Situação</th><th>Ações</th></tr></thead><tbody>
        <tr *ngFor="let company of results()"><td>{{ company.cnpj }}</td><td>{{ company.inscricao }}</td><td><strong>{{ company.razaoSocial }}</strong><small>{{ company.nomeFantasia }}</small></td><td>{{ company.tipoPessoa }}</td><td><span class="status-chip" [class.active]="company.situacao === 'Ativa'" [class.suspended]="company.situacao === 'Suspensa'" [class.closed]="company.situacao === 'Baixada'">{{ company.situacao }}</span></td><td><button class="btn outline small" (click)="select(company)"><app-icon name="external"/>Acessar Painel</button></td></tr>
      </tbody></table></div>
    </section>
  `
})
export class CompanySelectionComponent {
  readonly store = inject(PrototypeStore);
  private readonly router = inject(Router);

  documento = '';
  inscricao = '';
  nome = '';
  fantasia = '';
  bairro = '';

  results(): Company[] {
    const document = this.documento.toLowerCase().trim();
    const registration = this.inscricao.toLowerCase().trim();
    const name = this.nome.toLowerCase().trim();
    const fantasy = this.fantasia.toLowerCase().trim();
    const district = this.bairro.toLowerCase().trim();
    return this.store.companies().filter((company: Company) =>
      (!document || company.cnpj.toLowerCase().includes(document)) &&
      (!registration || company.inscricao.toLowerCase().includes(registration)) &&
      (!name || company.razaoSocial.toLowerCase().includes(name)) &&
      (!fantasy || company.nomeFantasia.toLowerCase().includes(fantasy)) &&
      (!district || company.bairro.toLowerCase().includes(district))
    );
  }

  clear(): void {
    this.documento = this.inscricao = this.nome = this.fantasia = this.bairro = '';
  }

  select(company: Company): void {
    this.store.selectCompany(company.id);
    void this.router.navigate(['/painel/empresa', company.id]);
  }
}

@Component({
  standalone: true,
  selector: 'app-consultations-hub',
  imports: [CommonModule, RouterLink, IconComponent],
  template: `
    <div class="breadcrumbs"><span>Painel da Empresa</span><app-icon name="chevron-right"/><strong>Consultas cadastrais</strong></div>
    <div class="page-top-row"><div><h1 class="page-title">Consultas cadastrais</h1><p class="page-subtitle">Capacidades antigas reunidas na sessão de consultas do Painel da Empresa.</p></div><a class="btn outline" routerLink="/painel">Voltar ao painel</a></div>
    <section class="consultation-cards-grid">
      <a class="consultation-card" *ngFor="let item of items" [routerLink]="['/painel/consultas', item.key]">
        <span class="round-icon small"><app-icon [name]="item.icon"/></span><div><strong>{{ item.title }}</strong><small>{{ item.description }}</small></div><app-icon name="chevron-right"/>
      </a>
    </section>
    <section class="prototype-card open-note"><app-icon name="info"/><p>CadSinc, REDESIM e Consulta Detalhada Pessoa permanecem com o comportamento marcado como <strong>em levantamento</strong>, pois seus filtros, resultados e ações ainda não foram detalhados.</p></section>
  `
})
export class ConsultationsHubComponent {
  readonly items = [
    { key: 'dados-cadastrais', title: 'Consulta de Dados Cadastrais', description: 'Busca geral por empresa, inscrição, situação e endereço.', icon: 'search' },
    { key: 'cadsinc', title: 'Consulta CadSinc', description: 'Capacidade antiga em levantamento funcional.', icon: 'database' },
    { key: 'redesim', title: 'Consulta REDESIM', description: 'Capacidade antiga em levantamento funcional.', icon: 'link' },
    { key: 'pessoa', title: 'Consulta Detalhada Pessoa', description: 'Capacidade antiga em levantamento funcional.', icon: 'user' },
    { key: 'raiz-cnpj', title: 'Consulta por Raiz do CNPJ', description: 'Localize matriz, filiais e subunidades pela raiz.', icon: 'building' },
    { key: 'cnae-atividade', title: 'Consulta CNAE × Atividade', description: 'Localize empresas pela atividade econômica informada.', icon: 'briefcase' }
  ];
}

interface ConsultationConfig {
  title: string;
  oldScreen: string;
  description: string;
  mode: 'general' | 'root' | 'cnae' | 'open';
}

@Component({
  standalone: true,
  selector: 'app-consultation-detail',
  imports: [CommonModule, FormsModule, RouterLink, IconComponent],
  template: `
    <div class="breadcrumbs"><span>Painel da Empresa</span><app-icon name="chevron-right"/><span>Consultas cadastrais</span><app-icon name="chevron-right"/><strong>{{ config.title }}</strong></div>
    <div class="page-top-row"><div><h1 class="page-title">{{ config.title }}</h1><p class="page-subtitle">{{ config.description }}</p></div><a class="btn outline" routerLink="/painel/consultas">Outras consultas</a></div>

    <section class="prototype-card open-content" *ngIf="config.mode === 'open'">
      <span class="round-icon"><app-icon name="info"/></span><h2>Funcionalidade em levantamento</h2>
      <p>O protótipo registra o caminho e o destino da tela antiga, mas não cria filtros, dados ou ações que ainda não foram informados.</p>
      <div class="legacy-path"><strong>Tela antiga relacionada:</strong><span>{{ config.oldScreen }}</span></div>
    </section>

    <ng-container *ngIf="config.mode !== 'open'">
      <section class="prototype-card search-panel">
        <h2 class="card-heading"><app-icon name="filter"/>Filtros de busca</h2>
        <div class="search-form-grid" *ngIf="config.mode === 'general'">
          <label class="field-group"><span>CNPJ</span><input [(ngModel)]="documento" placeholder="00.000.000/0000-00"></label>
          <label class="field-group"><span>Inscrição Municipal</span><input [(ngModel)]="inscricao"></label>
          <label class="field-group field-span-2"><span>Razão Social / Nome Fantasia</span><input [(ngModel)]="termo"></label>
          <label class="field-group"><span>Situação Cadastral</span><select [(ngModel)]="situacao"><option value="">Todas</option><option>Ativa</option><option>Suspensa</option><option>Baixada</option></select></label>
          <label class="field-group"><span>Bairro</span><input [(ngModel)]="bairro"></label>
        </div>
        <div class="search-form-grid compact" *ngIf="config.mode === 'root'">
          <label class="field-group field-span-2"><span>Raiz do CNPJ</span><input [(ngModel)]="raiz" placeholder="00.000.000"></label>
        </div>
        <div class="search-form-grid compact" *ngIf="config.mode === 'cnae'">
          <label class="field-group"><span>CNAE</span><input [(ngModel)]="cnae" placeholder="0000-0/00"></label>
          <label class="field-group field-span-2"><span>Atividade</span><input [(ngModel)]="atividade" placeholder="Digite parte da atividade econômica"></label>
        </div>
        <div class="panel-actions end-only"><button class="btn outline" (click)="clear()">Limpar</button><button class="btn primary"><app-icon name="search"/>Pesquisar</button></div>
      </section>

      <section class="prototype-card results-panel">
        <div class="card-title-row"><h2 class="card-heading"><app-icon name="list"/>Resultados encontrados</h2><span class="result-count">{{ results().length }} resultados</span></div>
        <div class="data-table-wrap"><table class="data-table"><thead><tr><th>CNPJ</th><th>Inscrição</th><th>Empresa</th><th>CNAE / Atividade</th><th>Situação</th><th>Ações</th></tr></thead><tbody>
          <tr *ngFor="let company of results()"><td>{{ company.cnpj }}</td><td>{{ company.inscricao }}</td><td><strong>{{ company.razaoSocial }}</strong><small>{{ company.nomeFantasia }}</small></td><td><strong>{{ company.cnae }}</strong><small>{{ company.atividade }}</small></td><td><span class="status-chip" [class.active]="company.situacao === 'Ativa'" [class.suspended]="company.situacao === 'Suspensa'" [class.closed]="company.situacao === 'Baixada'">{{ company.situacao }}</span></td><td><button class="icon-action" (click)="open(company)" title="Abrir empresa"><app-icon name="external"/></button></td></tr>
        </tbody></table></div>
      </section>
    </ng-container>
  `
})
export class ConsultationDetailComponent {
  readonly store = inject(PrototypeStore);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  documento = '';
  inscricao = '';
  termo = '';
  situacao = '';
  bairro = '';
  raiz = '';
  cnae = '';
  atividade = '';
  config: ConsultationConfig = this.configuration('dados-cadastrais');

  constructor() {
    this.route.paramMap.subscribe((params: ParamMap) => {
      this.config = this.configuration(params.get('tipo') ?? 'dados-cadastrais');
      this.clear();
    });
  }

  results(): Company[] {
    if (this.config.mode === 'open') return [];
    return this.store.companies().filter((company: Company) => {
      if (this.config.mode === 'root') return !this.raiz || company.raizCnpj.toLowerCase().includes(this.raiz.toLowerCase().trim());
      if (this.config.mode === 'cnae') return (!this.cnae || company.cnae.toLowerCase().includes(this.cnae.toLowerCase().trim())) && (!this.atividade || company.atividade.toLowerCase().includes(this.atividade.toLowerCase().trim()));
      return (!this.documento || company.cnpj.includes(this.documento)) && (!this.inscricao || company.inscricao.includes(this.inscricao)) && (!this.termo || `${company.razaoSocial} ${company.nomeFantasia}`.toLowerCase().includes(this.termo.toLowerCase().trim())) && (!this.situacao || company.situacao === this.situacao) && (!this.bairro || company.bairro.toLowerCase().includes(this.bairro.toLowerCase().trim()));
    });
  }

  clear(): void {
    this.documento = this.inscricao = this.termo = this.situacao = this.bairro = this.raiz = this.cnae = this.atividade = '';
  }

  open(company: Company): void {
    this.store.selectCompany(company.id);
    void this.router.navigate(['/painel/empresa', company.id]);
  }

  private configuration(key: string): ConsultationConfig {
    const configs: Record<string, ConsultationConfig> = {
      'dados-cadastrais': { title: 'Consulta de Dados Cadastrais', oldScreen: 'Consulta de dados Cadastrais', description: 'Pesquisa cadastral centralizada dentro do Painel da Empresa.', mode: 'general' },
      'cadsinc': { title: 'Consulta CadSinc', oldScreen: 'Consulta CadSinc', description: 'Destino da capacidade antiga dentro da sessão de consultas.', mode: 'open' },
      'redesim': { title: 'Consulta REDESIM', oldScreen: 'Consulta REDESIM', description: 'Destino da capacidade antiga dentro da sessão de consultas.', mode: 'open' },
      'pessoa': { title: 'Consulta Detalhada Pessoa', oldScreen: 'Consulta Detalhada Pessoa', description: 'Destino da capacidade antiga dentro da sessão de consultas.', mode: 'open' },
      'raiz-cnpj': { title: 'Consulta por Raiz do CNPJ', oldScreen: 'Consulta Por Raiz do CNPJ', description: 'Pesquisa de empresas relacionadas pela raiz informada.', mode: 'root' },
      'cnae-atividade': { title: 'Consulta CNAE × Atividade', oldScreen: 'Consulta CNAE x Atividade', description: 'Pesquisa por código CNAE ou descrição da atividade.', mode: 'cnae' }
    };
    return configs[key] ?? configs['dados-cadastrais'];
  }
}

@Component({
  standalone: true,
  selector: 'app-company-panel',
  imports: [CommonModule, RouterLink, IconComponent],
  template: `
    <div class="breadcrumbs"><span>Cadastro Econômico</span><app-icon name="chevron-right"/><span>Painel da Empresa</span><app-icon name="chevron-right"/><strong>{{ company.nomeFantasia }}</strong></div>
    <div class="page-top-row"><div><h1 class="page-title">Painel da Empresa</h1><p class="page-subtitle">Visão central do cadastro selecionado e acesso aos fluxos relacionados.</p></div><a class="btn outline" routerLink="/painel/visualizar-empresa">Trocar empresa</a></div>

    <section class="prototype-card company-overview-card">
      <span class="company-avatar"><app-icon name="building"/></span>

      <div class="overview-block">
        <div class="overview-field"><span>Nome empresarial</span><strong>{{ company.razaoSocial }}</strong></div>
        <div class="overview-field"><span>Nome fantasia</span><strong>{{ company.nomeFantasia }}</strong></div>
      </div>

      <div class="overview-block">
        <div class="overview-field"><span>CNPJ</span><strong>{{ company.cnpj }}</strong></div>
        <div class="overview-field"><span>Inscrição Municipal</span><strong>{{ company.inscricao }}</strong></div>
      </div>

      <div class="overview-block">
        <div class="overview-field"><span>Situação</span><span class="status-chip" [class.active]="company.situacao === 'Ativa'" [class.suspended]="company.situacao === 'Suspensa'" [class.closed]="company.situacao === 'Baixada'">{{ company.situacao }}</span></div>
        <div class="overview-field"><span>Origem dos dados</span><strong>{{ company.origem }}</strong></div>
      </div>

      <div class="overview-buttons"><button class="btn primary" (click)="openRegistration()"><app-icon name="edit"/>Abrir Cadastro Unificado</button><a class="btn outline" [routerLink]="['/historico/empresa', company.id, 'cadastro']"><app-icon name="history"/>Abrir histórico</a></div>
    </section>

    <div class="panel-main-layout">
      <main>
        <section class="status-cards-grid">
          <a class="status-card" [routerLink]="['/painel/empresa',company.id,'situacao']"><span class="round-icon small"><app-icon name="check-circle"/></span><div><span>Situação cadastral e fiscal</span><strong>{{ company.situacao }} · {{ company.fiscal }}</strong></div></a>
          <a class="status-card" [routerLink]="['/painel/empresa',company.id,'credenciamento']"><span class="round-icon small"><app-icon name="shield"/></span><div><span>Credenciamento</span><strong>{{ company.credenciamento }}</strong></div></a>
          <a class="status-card" [routerLink]="['/painel/empresa',company.id,'pendencias']"><span class="round-icon small"><app-icon name="alert"/></span><div><span>Pendências</span><strong>{{ company.pendencias.length }}</strong></div></a>
          <a class="status-card" [routerLink]="['/painel/empresa',company.id,'regimes']"><span class="round-icon small"><app-icon name="database"/></span><div><span>Regime</span><strong>{{ company.regime }}</strong></div></a>
        </section>

        <section class="prototype-card summary-card">
          <h2 class="card-heading"><app-icon name="document"/>Resumo cadastral</h2>
          <div class="summary-table-grid">
            <div><span>Natureza jurídica</span><strong>{{ company.natureza }}</strong></div><div><span>CNAE</span><strong>{{ company.cnae }}</strong></div>
            <div class="summary-span"><span>Atividade</span><strong>{{ company.atividade }}</strong></div>
            <div class="summary-span"><span>Endereço</span><strong>{{ company.endereco }}, {{ company.numero }} - {{ company.bairro }}, {{ company.cidade }}</strong></div>
            <div><span>E-mail</span><strong>{{ company.email }}</strong></div><div><span>Telefone</span><strong>{{ company.telefone }}</strong></div>
          </div>
        </section>
      </main>

      <aside class="right-rail">
        <section class="rail-card link-rail"><h3>Funcionalidades do painel</h3>
          <a [routerLink]="['/painel/empresa',company.id,'credenciamento']">Credenciamento<app-icon name="chevron-right"/></a>
          <a [routerLink]="['/painel/empresa',company.id,'situacao']">Situação cadastral e fiscal<app-icon name="chevron-right"/></a>
          <a [routerLink]="['/painel/empresa',company.id,'pendencias']">Pendências<app-icon name="chevron-right"/></a>
          <a [routerLink]="['/painel/empresa',company.id,'ocorrencias']">Ocorrências<app-icon name="chevron-right"/></a>
          <a [routerLink]="['/painel/empresa',company.id,'regimes']">Regimes<app-icon name="chevron-right"/></a>
          <a [routerLink]="['/painel/empresa',company.id,'vinculos']">Vínculos<app-icon name="chevron-right"/></a>
          <a [routerLink]="['/painel/empresa',company.id,'recadastramento']">Recadastramento<app-icon name="chevron-right"/></a>
          <a [routerLink]="['/painel/empresa',company.id,'beneficios']">Benefícios<app-icon name="chevron-right"/></a>
        </section>
      </aside>
    </div>
  `
})
export class CompanyPanelComponent {
  readonly store = inject(PrototypeStore);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) this.store.selectCompany(id);
  }

  get company(): Company { return this.store.selectedCompany; }

  openRegistration(): void {
    const redirect = `/cadastro-unificado/empresa/${this.company.id}/dados-gerais`;
    this.store.beginJudicialFlow(redirect);
    void this.router.navigate(['/cadastro-unificado/desbloqueio'], { queryParams: { redirect } });
  }
}
