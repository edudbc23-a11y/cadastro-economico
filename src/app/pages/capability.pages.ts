import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, ParamMap, Router, RouterLink } from '@angular/router';
import { Company, PrototypeStore } from '../core/prototype.store';
import { IconComponent } from '../shared-icon.component';

interface CapabilityConfig {
  title: string;
  subtitle: string;
  icon: string;
  oldScreens: string[];
  status: 'known' | 'partial' | 'open';
}

@Component({
  standalone: true,
  selector: 'app-company-capability',
  imports: [CommonModule, RouterLink, IconComponent],
  template: `
    <div class="breadcrumbs"><span>Painel da Empresa</span><app-icon name="chevron-right"/><span>{{ company.nomeFantasia }}</span><app-icon name="chevron-right"/><strong>{{ config.title }}</strong></div>
    <div class="page-top-row"><div><h1 class="page-title">{{ config.title }}</h1><p class="page-subtitle">{{ config.subtitle }}</p></div><a class="btn outline" [routerLink]="['/painel/empresa',company.id]">Voltar ao painel</a></div>

    <section class="prototype-card compact-company-context">
      <span class="round-icon small"><app-icon name="building"/></span><div><strong>{{ company.razaoSocial }}</strong><small>{{ company.cnpj }} · Inscrição {{ company.inscricao }}</small></div><span class="status-chip" [class.active]="company.situacao === 'Ativa'" [class.suspended]="company.situacao === 'Suspensa'" [class.closed]="company.situacao === 'Baixada'">{{ company.situacao }}</span>
    </section>

    <div class="capability-layout">
      <main>
        <section class="prototype-card capability-content" [ngSwitch]="capability">
          <ng-container *ngSwitchCase="'credenciamento'">
            <h2 class="card-heading"><app-icon name="shield"/>Situação do credenciamento</h2>
            <div class="value-banner"><span>Condição atual</span><strong>{{ company.credenciamento }}</strong></div>
            <div class="open-warning"><app-icon name="info"/><p>A verificação está representada no protótipo. As regras para alteração, cancelamento, perfis e efeitos permanecem em levantamento.</p></div>
          </ng-container>

          <ng-container *ngSwitchCase="'situacao'">
            <h2 class="card-heading"><app-icon name="check-circle"/>Situação atual</h2>
            <div class="summary-table-grid"><div><span>Situação cadastral</span><strong>{{ company.situacao }}</strong></div><div><span>Situação fiscal</span><strong>{{ company.fiscal }}</strong></div><div><span>Origem</span><strong>{{ company.origem }}</strong></div><div><span>Motivo de baixa</span><strong>{{ company.motivoBaixa || 'Não informado' }}</strong></div></div>
            <div class="panel-actions end-only"><button class="btn primary" (click)="openSituationChange()"><app-icon name="lock"/>Acessar alteração controlada</button></div>
          </ng-container>

          <ng-container *ngSwitchCase="'pendencias'">
            <h2 class="card-heading"><app-icon name="alert"/>Pendências da empresa</h2>
            <ul class="simple-list" *ngIf="company.pendencias.length; else noPending"><li *ngFor="let item of company.pendencias"><app-icon name="alert"/><span>{{ item }}</span></li></ul>
            <ng-template #noPending><div class="empty-state"><app-icon name="check-circle"/><strong>Nenhuma pendência registrada nos dados fictícios.</strong></div></ng-template>
            <div class="open-warning"><app-icon name="info"/><p>A capacidade antiga de Liberação Manual de Pendências está vinculada a esta tela, mas suas condições, perfis e efeitos permanecem em levantamento.</p></div>
          </ng-container>

          <ng-container *ngSwitchCase="'ocorrencias'">
            <h2 class="card-heading"><app-icon name="clipboard"/>Ocorrências registradas</h2>
            <ul class="simple-list" *ngIf="company.ocorrencias.length; else noOccurrence"><li *ngFor="let item of company.ocorrencias"><app-icon name="document"/><span>{{ item }}</span></li></ul>
            <ng-template #noOccurrence><div class="empty-state"><app-icon name="info"/><strong>Nenhuma ocorrência de exemplo.</strong></div></ng-template>
            <div class="open-warning"><app-icon name="info"/><p>Os tipos, campos, anexos e efeitos da Inclusão de Ocorrências ainda precisam ser levantados. O protótipo não cria um formulário sem essa definição.</p></div>
          </ng-container>

          <ng-container *ngSwitchCase="'regimes'">
            <h2 class="card-heading"><app-icon name="database"/>Regime cadastrado</h2>
            <div class="value-banner"><span>Regime atual</span><strong>{{ company.regime }}</strong></div>
            <div class="open-warning"><app-icon name="info"/><p>A Manutenção de Regimes deverá permanecer como fluxo controlado. Regras de origem, vigência e alteração permanecem em levantamento.</p></div>
          </ng-container>

          <ng-container *ngSwitchCase="'vinculos'">
            <h2 class="card-heading"><app-icon name="link"/>Vínculos relacionados</h2>
            <ul class="simple-list" *ngIf="company.vinculos.length; else noLinks"><li *ngFor="let item of company.vinculos"><app-icon name="link"/><span>{{ item }}</span></li></ul>
            <ng-template #noLinks><div class="empty-state"><app-icon name="info"/><strong>Nenhum vínculo de exemplo.</strong></div></ng-template>
            <div class="two-capability-cards"><div><strong>Vínculo Inscrição Imobiliária</strong><small>Regras em levantamento.</small></div><div><strong>Vínculo Atividade Licenciada</strong><small>Regras em levantamento.</small></div></div>
          </ng-container>

          <ng-container *ngSwitchCase="'recadastramento'">
            <h2 class="card-heading"><app-icon name="refresh"/>Situação do recadastramento</h2>
            <div class="value-banner"><span>Status demonstrativo</span><strong>{{ company.recadastramento }}</strong></div>
            <div class="two-capability-cards"><div><strong>Visão Prefeitura</strong><small>Deferimento de Recadastramento — etapas e regras em levantamento.</small></div><a [routerLink]="['/contribuinte/empresa',company.id,'recadastramento','acompanhar']"><strong>Visão Contribuinte</strong><small>Solicitação e acompanhamento.</small></a></div>
          </ng-container>

          <ng-container *ngSwitchCase="'beneficios'">
            <div class="open-content embedded"><span class="round-icon"><app-icon name="briefcase"/></span><h2>Solicitação de Benefício</h2><p>A capacidade antiga está vinculada ao Painel da Empresa na visão do contribuinte. Tipos, elegibilidade, documentos, etapas e efeitos permanecem em levantamento.</p><a class="btn outline" [routerLink]="['/contribuinte/empresa',company.id,'beneficios']">Abrir visão do contribuinte</a></div>
          </ng-container>
        </section>
      </main>

      <aside class="right-rail">
        <section class="rail-card"><h3>Capacidades antigas relacionadas</h3><ul class="legacy-list"><li *ngFor="let old of config.oldScreens">{{ old }}</li></ul></section>
        <section class="rail-card"><h3>Grau de definição</h3><span class="definition-chip" [class.known]="config.status === 'known'" [class.partial]="config.status === 'partial'" [class.open]="config.status === 'open'">{{ config.status === 'known' ? 'Base confirmada' : config.status === 'partial' ? 'Parcial — detalhar' : 'Em levantamento' }}</span></section>
      </aside>
    </div>
  `
})
export class CompanyCapabilityComponent {
  readonly store = inject(PrototypeStore);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  capability = 'credenciamento';
  config: CapabilityConfig = this.getConfig('credenciamento');

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) this.store.selectCompany(id);
    this.route.paramMap.subscribe((params: ParamMap) => {
      this.capability = params.get('capacidade') ?? 'credenciamento';
      this.config = this.getConfig(this.capability);
    });
  }

  get company(): Company { return this.store.selectedCompany; }

  openSituationChange(): void {
    const redirect = `/cadastro-unificado/empresa/${this.company.id}/situacao-cadastral`;
    this.store.beginJudicialFlow(redirect);
    void this.router.navigate(['/cadastro-unificado/desbloqueio'], { queryParams: { redirect } });
  }

  private getConfig(key: string): CapabilityConfig {
    const configs: Record<string, CapabilityConfig> = {
      credenciamento: { title: 'Credenciamento', subtitle: 'Consulta e destino das capacidades de verificação, alteração e cancelamento.', icon: 'shield', oldScreens: ['Verificação de Credenciamento', 'Alteração/Cancelamento de Credenciamento'], status: 'open' },
      situacao: { title: 'Situação cadastral e fiscal', subtitle: 'Visualização da condição atual e acesso à alteração controlada.', icon: 'check-circle', oldScreens: ['Alteração de Situação Cadastral'], status: 'partial' },
      pendencias: { title: 'Pendências', subtitle: 'Visualização das pendências vinculadas à empresa.', icon: 'alert', oldScreens: ['Liberação Manual de Pendências'], status: 'open' },
      ocorrencias: { title: 'Ocorrências', subtitle: 'Destino da capacidade de inclusão de ocorrências.', icon: 'clipboard', oldScreens: ['Inclusão de Ocorrências'], status: 'open' },
      regimes: { title: 'Regimes', subtitle: 'Visualização e destino da manutenção de regimes.', icon: 'database', oldScreens: ['Manutenção de Regimes'], status: 'open' },
      vinculos: { title: 'Vínculos', subtitle: 'Centralização dos vínculos relacionados à empresa.', icon: 'link', oldScreens: ['Vínculo Inscrição Imobiliária', 'Vínculo Atividade Licenciada'], status: 'open' },
      recadastramento: { title: 'Recadastramento', subtitle: 'Acesso às capacidades internas e do contribuinte.', icon: 'refresh', oldScreens: ['Deferimento de Recadastramento', 'Solicitação de Recadastramento', 'Acompanhamento de Recadastramento'], status: 'partial' },
      beneficios: { title: 'Benefícios', subtitle: 'Destino da solicitação de benefício na visão do contribuinte.', icon: 'briefcase', oldScreens: ['Solicitação de Benefício'], status: 'open' }
    };
    return configs[key] ?? configs['credenciamento'];
  }
}
