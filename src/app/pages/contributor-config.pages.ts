import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, ParamMap, Router, RouterLink } from '@angular/router';
import { Company, PrototypeStore } from '../core/prototype.store';
import { IconComponent } from '../shared-icon.component';

@Component({
  standalone: true,
  selector: 'app-contributor-panel',
  imports: [CommonModule, FormsModule, RouterLink, IconComponent],
  template: `
    <div class="breadcrumbs"><span>Cadastro Econômico</span><app-icon name="chevron-right"/><strong>Visão do contribuinte</strong></div>
    <div class="page-top-row"><div><h1 class="page-title">Painel da Empresa</h1><p class="page-subtitle">Consulta dos dados da empresa e acesso aos serviços destinados ao contribuinte.</p></div><span class="profile-badge"><app-icon name="user"/>Perfil Contribuinte</span></div>

    <section class="prototype-card contributor-switcher">
      <label class="field-group"><span>Empresa de demonstração</span><select [ngModel]="company.id" (ngModelChange)="changeCompany($event)"><option *ngFor="let item of store.companies()" [ngValue]="item.id">{{ item.nomeFantasia }} · {{ item.cnpj }}</option></select></label>
      <small>O vínculo real entre usuário e empresas ainda precisa ser definido. O seletor existe apenas para testar os dados fictícios.</small>
    </section>

    <section class="prototype-card contributor-company">
      <span class="company-avatar"><app-icon name="building"/></span><div><span>Empresa</span><strong>{{ company.razaoSocial }}</strong><small>{{ company.cnpj }} · Inscrição {{ company.inscricao }}</small></div><span class="status-chip" [class.active]="company.situacao === 'Ativa'" [class.suspended]="company.situacao === 'Suspensa'" [class.closed]="company.situacao === 'Baixada'">{{ company.situacao }}</span>
    </section>

    <div class="contributor-layout">
      <main>
        <section class="prototype-card summary-card"><h2 class="card-heading"><app-icon name="document"/>Dados cadastrais</h2><div class="summary-table-grid"><div><span>Nome fantasia</span><strong>{{ company.nomeFantasia }}</strong></div><div><span>Regime</span><strong>{{ company.regime }}</strong></div><div><span>E-mail</span><strong>{{ company.email }}</strong></div><div><span>Telefone</span><strong>{{ company.telefone }}</strong></div><div class="summary-span"><span>Endereço</span><strong>{{ company.endereco }}, {{ company.numero }} - {{ company.bairro }}, {{ company.cidade }}</strong></div><div><span>Atividade</span><strong>{{ company.atividade }}</strong></div><div><span>Recadastramento</span><strong>{{ company.recadastramento }}</strong></div></div></section>
      </main>
      <aside class="right-rail"><section class="rail-card link-rail"><h3>Serviços disponíveis</h3><a [routerLink]="['/contribuinte/empresa',company.id,'recadastramento','solicitar']"><app-icon name="edit"/>Solicitar recadastramento<app-icon name="chevron-right"/></a><a [routerLink]="['/contribuinte/empresa',company.id,'recadastramento','acompanhar']"><app-icon name="history"/>Acompanhar recadastramento<app-icon name="chevron-right"/></a><a [routerLink]="['/contribuinte/empresa',company.id,'beneficios']"><app-icon name="briefcase"/>Solicitar benefício<app-icon name="chevron-right"/></a></section></aside>
    </div>
  `
})
export class ContributorPanelComponent {
  readonly store = inject(PrototypeStore);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  constructor() {
    this.store.setProfile('contribuinte');
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) this.store.selectCompany(id);
  }

  get company(): Company { return this.store.selectedCompany; }

  changeCompany(id: number): void {
    this.store.selectCompany(Number(id));
    void this.router.navigate(['/contribuinte/empresa', id]);
  }
}

@Component({
  standalone: true,
  selector: 'app-contributor-recad',
  imports: [CommonModule, FormsModule, RouterLink, IconComponent],
  template: `
    <div class="breadcrumbs"><span>Contribuinte</span><app-icon name="chevron-right"/><span>Recadastramento</span><app-icon name="chevron-right"/><strong>{{ mode === 'solicitar' ? 'Solicitar' : 'Acompanhar' }}</strong></div>
    <div class="page-top-row"><div><h1 class="page-title">{{ mode === 'solicitar' ? 'Solicitação de Recadastramento' : 'Acompanhamento de Recadastramento' }}</h1><p class="page-subtitle">{{ company.razaoSocial }}</p></div><a class="btn outline" [routerLink]="['/contribuinte/empresa',company.id]">Voltar ao painel</a></div>

    <section class="prototype-card" *ngIf="mode === 'solicitar'">
      <div class="process-steps"><span class="active">1. Dados atuais</span><span>2. Alterações</span><span>3. Documentos</span><span>4. Envio</span></div>
      <div class="open-warning"><app-icon name="info"/><p>Etapas, campos, documentos, validações e bloqueios ainda precisam ser levantados. O protótipo permite apenas simular o início da solicitação.</p></div>
      <label class="field-group"><span>Observação para demonstração</span><textarea rows="5" [(ngModel)]="observation" placeholder="Campo livre apenas para testar o fluxo"></textarea></label>
      <div class="panel-actions end-only"><button class="btn primary" (click)="submit()"><app-icon name="check-circle"/>Registrar solicitação simulada</button></div>
    </section>

    <section class="prototype-card tracking-card" *ngIf="mode === 'acompanhar'">
      <div><span>Situação demonstrativa</span><strong>{{ company.recadastramento }}</strong></div><span class="status-chip suspended">Acompanhamento</span>
      <div class="tracking-steps"><div class="done"><i>✓</i><strong>Solicitação registrada</strong><small>Fluxo demonstrativo</small></div><div class="active"><i>2</i><strong>Análise cadastral</strong><small>Status conforme empresa selecionada</small></div><div><i>3</i><strong>Conclusão</strong><small>Aguardando</small></div></div>
      <div class="open-warning"><app-icon name="info"/><p>Status, eventos, mensagens, documentos e prazos ainda precisam ser levantados com a área do Cadastro Econômico.</p></div>
    </section>
  `
})
export class ContributorRecadComponent {
  readonly store = inject(PrototypeStore);
  private readonly route = inject(ActivatedRoute);
  mode = 'solicitar';
  observation = '';

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) this.store.selectCompany(id);
    this.route.paramMap.subscribe((params: ParamMap) => this.mode = params.get('acao') ?? 'solicitar');
  }

  get company(): Company { return this.store.selectedCompany; }

  submit(): void {
    this.store.setRecadastramento('Solicitação registrada — aguardando análise');
    this.store.addHistory('Recadastramento', 'Solicitação do contribuinte', 'Sem solicitação', 'Aguardando análise', this.observation || 'Solicitação simulada', 'CONTRIBUINTE.DEMONSTRAÇÃO', 'Portal');
  }
}

@Component({
  standalone: true,
  selector: 'app-contributor-benefit',
  imports: [RouterLink, IconComponent],
  template: `<div class="breadcrumbs"><span>Contribuinte</span><app-icon name="chevron-right"/><strong>Solicitação de Benefício</strong></div><div class="page-top-row"><div><h1 class="page-title">Solicitação de Benefício</h1><p class="page-subtitle">Capacidade antiga vinculada ao Painel da Empresa do contribuinte.</p></div><a class="btn outline" [routerLink]="['/contribuinte/empresa',store.selectedCompanyId()]">Voltar</a></div><section class="prototype-card open-content"><span class="round-icon"><app-icon name="briefcase"/></span><h2>Funcionalidade em levantamento</h2><p>Tipos de benefício, elegibilidade, documentos, etapas, status, responsáveis e efeitos ainda não foram informados.</p><div class="legacy-path"><strong>Tela antiga relacionada:</strong><span>Solicitação de Benefício</span></div></section>`
})
export class ContributorBenefitComponent {
  readonly store = inject(PrototypeStore);
}

interface ConfigPage {
  title: string;
  oldPath: string;
  note: string;
}

@Component({
  standalone: true,
  selector: 'app-configuration-page',
  imports: [RouterLink, IconComponent],
  template: `
    <div class="breadcrumbs"><span>Cadastro Econômico</span><app-icon name="chevron-right"/><span>Configurações</span><app-icon name="chevron-right"/><strong>{{ config.title }}</strong></div>
    <div class="page-top-row"><div><h1 class="page-title">{{ config.title }}</h1><p class="page-subtitle">Capacidade preservada no grupo de Configurações.</p></div><a class="btn outline" routerLink="/">Voltar ao dashboard</a></div>
    <section class="prototype-card open-content"><span class="round-icon"><app-icon name="settings"/></span><h2>Funcionalidade em levantamento</h2><p>{{ config.note }}</p><div class="legacy-path"><strong>Caminho antigo:</strong><span>{{ config.oldPath }}</span></div></section>
  `
})
export class ConfigurationPageComponent {
  private readonly route = inject(ActivatedRoute);
  config = this.getConfig('tabelas-gerais');

  constructor() {
    this.route.paramMap.subscribe((params: ParamMap) => this.config = this.getConfig(params.get('tipo') ?? 'tabelas-gerais'));
  }

  private getConfig(key: string): ConfigPage {
    const prefix = 'Cadastro Econômico > Configurações > ';
    const configs: Record<string, ConfigPage> = {
      'tabelas-gerais': { title: 'Tabelas Gerais', oldPath: prefix + 'Tabelas Gerais', note: 'Tabelas administradas, campos, operações, validações, dependências e perfis precisam ser levantados.' },
      'configuracao-natureza-juridica': { title: 'Configuração de Natureza Jurídica', oldPath: prefix + 'Configuração de Natureza Jurídica', note: 'É necessário diferenciar esta capacidade da manutenção de Natureza Jurídica e levantar suas regras e vínculos.' },
      'tipo-logradouro': { title: 'Tipo de Logradouro', oldPath: prefix + 'Tipo de Logradouro', note: 'Cadastro, alteração, inativação, códigos, integrações e impactos nos endereços precisam ser levantados.' },
      'natureza-juridica': { title: 'Natureza Jurídica', oldPath: prefix + 'Natureza Jurídica', note: 'Campos, origem, vigência, qualificações relacionadas e diferença para a tela de configuração precisam ser levantados.' },
      'orgao-registro': { title: 'Órgão de Registro', oldPath: prefix + 'Órgão de Registro', note: 'Campos, códigos, abrangência, vigência, inativação e dependências cadastrais precisam ser levantados.' },
      cbo: { title: 'Manutenção de CBO', oldPath: prefix + 'Manutenção de CBO', note: 'Dados mantidos, origem, operações, validações e módulos consumidores precisam ser levantados.' },
      'parametros-processo': { title: 'Parâmetros de Processo', oldPath: prefix + 'Parâmetros de Processo', note: 'Parâmetros, valores, vigência, validações, trilha de alteração e processos consumidores precisam ser levantados.' },
      mensagens: { title: 'Cadastro de Mensagens de Sistema', oldPath: prefix + 'Cadastro de Mensagens de Sistema', note: 'Chaves, textos, variáveis, contextos, vigência, idioma e perfis precisam ser levantados.' },
      'iss-fixo': { title: 'Manutenção ISS Fixo', oldPath: prefix + 'Manutenção ISS FIXO', note: 'Finalidade, dados, regras fiscais, vigências, perfis, efeitos e integrações precisam ser levantados com a área fiscal.' }
    };
    return configs[key] ?? configs['tabelas-gerais'];
  }
}
