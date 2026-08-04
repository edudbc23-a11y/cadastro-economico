import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, ParamMap, RouterLink } from '@angular/router';
import { Company, HistoryEntry, PrototypeStore } from '../core/prototype.store';
import { IconComponent } from '../shared-icon.component';

@Component({
  standalone: true,
  selector: 'app-history-hub',
  imports: [CommonModule, RouterLink, IconComponent],
  template: `
    <div class="breadcrumbs"><span>Cadastro Econômico</span><app-icon name="chevron-right"/><strong>Histórico e Quadro Societário</strong></div>
    <div class="page-top-row"><div><h1 class="page-title">Histórico e Quadro Societário</h1><p class="page-subtitle">Rastreabilidade cadastral, operacional, societária e judicial da empresa selecionada.</p></div><a class="btn outline" routerLink="/painel/visualizar-empresa">Trocar empresa</a></div>

    <section class="prototype-card compact-company-context large">
      <span class="company-avatar"><app-icon name="building"/></span><div><span>Empresa selecionada</span><strong>{{ company.razaoSocial }}</strong><small>{{ company.cnpj }} · IM {{ company.inscricao }}</small></div><span class="status-chip" [class.active]="company.situacao === 'Ativa'" [class.suspended]="company.situacao === 'Suspensa'" [class.closed]="company.situacao === 'Baixada'">{{ company.situacao }}</span>
    </section>

    <section class="history-hub-grid">
      <a [routerLink]="['/historico/empresa',company.id,'cadastro']"><span class="round-icon"><app-icon name="history"/></span><div><strong>Histórico cadastral</strong><small>Consulta Histórico de Cadastro</small></div><app-icon name="chevron-right"/></a>
      <a [routerLink]="['/historico/empresa',company.id,'operacoes']"><span class="round-icon"><app-icon name="list"/></span><div><strong>Histórico de operações</strong><small>Consulta Histórico de Operações</small></div><app-icon name="chevron-right"/></a>
      <a [routerLink]="['/historico/empresa',company.id,'objeto-social']"><span class="round-icon"><app-icon name="document"/></span><div><strong>Histórico do objeto social</strong><small>Versões anteriores e atuais</small></div><app-icon name="chevron-right"/></a>
      <a [routerLink]="['/historico/empresa',company.id,'quadro-societario']"><span class="round-icon"><app-icon name="users"/></span><div><strong>Quadro societário</strong><small>Integrantes atuais e anteriores</small></div><app-icon name="chevron-right"/></a>
      <a [routerLink]="['/historico/empresa',company.id,'auditoria-judicial']"><span class="round-icon"><app-icon name="shield"/></span><div><strong>Auditoria judicial</strong><small>Passagens pelo desbloqueio e alterações</small></div><app-icon name="chevron-right"/></a>
    </section>
  `
})
export class HistoryHubComponent {
  readonly store = inject(PrototypeStore);
  get company(): Company { return this.store.selectedCompany; }
}

interface HistoryConfig {
  title: string;
  subtitle: string;
  oldScreen: string;
  mode: 'history' | 'operations' | 'object' | 'audit';
}

@Component({
  standalone: true,
  selector: 'app-history-section',
  imports: [CommonModule, FormsModule, RouterLink, IconComponent],
  template: `
    <div class="breadcrumbs"><span>Histórico e Quadro Societário</span><app-icon name="chevron-right"/><strong>{{ config.title }}</strong></div>
    <div class="page-top-row"><div><h1 class="page-title">{{ config.title }}</h1><p class="page-subtitle">{{ config.subtitle }}</p></div><a class="btn outline" routerLink="/historico">Voltar ao hub</a></div>

    <section class="prototype-card history-company-card">
      <span class="company-avatar"><app-icon name="building"/></span><div><span>Nome empresarial</span><strong>{{ company.razaoSocial }}</strong><span>Nome fantasia</span><strong>{{ company.nomeFantasia }}</strong></div><div><span>CNPJ</span><strong>{{ company.cnpj }}</strong><span>Inscrição Municipal</span><strong>{{ company.inscricao }}</strong></div><div><span>Situação</span><span class="status-chip" [class.active]="company.situacao === 'Ativa'" [class.suspended]="company.situacao === 'Suspensa'" [class.closed]="company.situacao === 'Baixada'">{{ company.situacao }}</span><span>Origem</span><strong>{{ company.origem }}</strong></div><div class="history-buttons"><a class="btn outline" [routerLink]="['/painel/empresa',company.id]">Voltar ao painel</a></div>
    </section>

    <div class="history-layout">
      <main>
        <section class="prototype-card history-workspace" *ngIf="config.mode !== 'audit'">
          <div class="history-filters">
            <label class="field-group"><span>Pesquisar no histórico</span><input [(ngModel)]="term" placeholder="Campo, descrição ou usuário"></label>
            <label class="field-group"><span>Origem</span><select [(ngModel)]="origin"><option value="">Todas</option><option>Municipal</option><option>Receita Federal</option><option>B-Cadastro</option><option>Integrada</option></select></label>
            <button class="btn outline filter-clear" (click)="term=''; origin=''">Limpar</button>
          </div>
          <div class="data-table-wrap"><table class="data-table"><thead><tr><th>Data/Hora</th><th>Tipo</th><th>Campo</th><th>Antes</th><th>Depois</th><th>Usuário</th><th>Origem</th></tr></thead><tbody>
            <tr *ngFor="let entry of entries()"><td>{{ entry.data }}</td><td>{{ entry.tipo }}</td><td>{{ entry.campo }}</td><td>{{ entry.antes }}</td><td>{{ entry.depois }}</td><td>{{ entry.responsavel }}</td><td><span class="origin-chip">{{ entry.origem }}</span></td></tr>
            <tr *ngIf="!entries().length"><td colspan="7"><div class="empty-state compact"><app-icon name="info"/><strong>Nenhum registro encontrado.</strong></div></td></tr>
          </tbody></table></div>
          <div class="open-warning" *ngIf="config.mode === 'operations'"><app-icon name="info"/><p>Os filtros e o conteúdo detalhado da antiga Consulta Histórico de Operações ainda precisam ser levantados. A tabela utiliza os registros demonstrativos disponíveis.</p></div>
        </section>

        <section class="prototype-card history-workspace" *ngIf="config.mode === 'audit'">
          <div class="card-title-row"><h2 class="card-heading"><app-icon name="shield"/>Passagens registradas</h2><span class="result-count">{{ company.auditoriasJudiciais.length }} registros</span></div>
          <div class="data-table-wrap"><table class="data-table"><thead><tr><th>Data/Hora</th><th>Destino</th><th>Processo</th><th>Anexo</th><th>Servidor</th><th>Justificativa</th><th>Usuário</th></tr></thead><tbody>
            <tr *ngFor="let audit of company.auditoriasJudiciais"><td>{{ audit.data }}</td><td>{{ audit.destino }}</td><td>{{ audit.numeroProcesso }}</td><td>{{ audit.nomeAnexo }}</td><td>{{ audit.servidorAutorizado }}</td><td>{{ audit.justificativa }}</td><td>{{ audit.usuario }}</td></tr>
            <tr *ngIf="!company.auditoriasJudiciais.length"><td colspan="7"><div class="empty-state compact"><app-icon name="shield"/><strong>Nenhuma passagem pelo desbloqueio foi registrada para esta empresa.</strong></div></td></tr>
          </tbody></table></div>
        </section>
      </main>

      <aside class="right-rail">
        <section class="rail-card"><h3>Tela antiga relacionada</h3><p>{{ config.oldScreen }}</p></section>
        <section class="rail-card link-rail"><h3>Acessos rápidos</h3><a [routerLink]="['/historico/empresa',company.id,'cadastro']">Histórico cadastral<app-icon name="chevron-right"/></a><a [routerLink]="['/historico/empresa',company.id,'operacoes']">Operações<app-icon name="chevron-right"/></a><a [routerLink]="['/historico/empresa',company.id,'objeto-social']">Objeto social<app-icon name="chevron-right"/></a><a [routerLink]="['/historico/empresa',company.id,'quadro-societario']">Quadro societário<app-icon name="chevron-right"/></a><a [routerLink]="['/historico/empresa',company.id,'auditoria-judicial']">Auditoria judicial<app-icon name="chevron-right"/></a></section>
      </aside>
    </div>
  `
})
export class HistorySectionComponent {
  readonly store = inject(PrototypeStore);
  private readonly route = inject(ActivatedRoute);
  config: HistoryConfig = this.getConfig('cadastro');
  term = '';
  origin = '';

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) this.store.selectCompany(id);
    this.route.paramMap.subscribe((params: ParamMap) => this.config = this.getConfig(params.get('secao') ?? 'cadastro'));
  }

  get company(): Company { return this.store.selectedCompany; }

  entries(): HistoryEntry[] {
    let entries = this.company.historico;
    if (this.config.mode === 'object') entries = entries.filter(entry => entry.tipo.toLowerCase().includes('objeto') || entry.campo.toLowerCase().includes('objeto'));
    if (this.config.mode === 'operations') entries = entries.filter(entry => entry.tipo !== 'Objeto social');
    const term = this.term.toLowerCase().trim();
    return entries.filter(entry => (!term || `${entry.tipo} ${entry.campo} ${entry.descricao} ${entry.responsavel}`.toLowerCase().includes(term)) && (!this.origin || entry.origem === this.origin));
  }

  private getConfig(key: string): HistoryConfig {
    const configs: Record<string, HistoryConfig> = {
      cadastro: { title: 'Histórico cadastral', subtitle: 'Consulte alterações cadastrais preservando valores anteriores e atuais.', oldScreen: 'Consulta Histórico de Cadastro', mode: 'history' },
      operacoes: { title: 'Histórico de operações', subtitle: 'Consulte as ações executadas no Cadastro Econômico.', oldScreen: 'Consulta Histórico de Operações', mode: 'operations' },
      'objeto-social': { title: 'Histórico do objeto social', subtitle: 'Consulte versões anteriores e atuais do objeto social.', oldScreen: 'Nova capacidade definida no escopo do projeto', mode: 'object' },
      'auditoria-judicial': { title: 'Auditoria judicial', subtitle: 'Consulte as passagens pelo desbloqueio judicial e os dados informados.', oldScreen: 'Nova capacidade de auditoria vinculada ao Cadastro Unificado', mode: 'audit' }
    };
    return configs[key] ?? configs['cadastro'];
  }
}

@Component({
  standalone: true,
  selector: 'app-partners-page',
  imports: [CommonModule, FormsModule, RouterLink, IconComponent],
  template: `
    <div class="breadcrumbs"><span>Histórico e Quadro Societário</span><app-icon name="chevron-right"/><strong>Quadro societário</strong></div>
    <div class="page-top-row"><div><h1 class="page-title">Quadro Societário</h1><p class="page-subtitle">Preserve integrantes atuais e anteriores, qualificações e datas de entrada e saída.</p></div><a class="btn outline" routerLink="/historico">Voltar ao hub</a></div>

    <section class="prototype-card compact-company-context"><span class="round-icon small"><app-icon name="building"/></span><div><strong>{{ company.razaoSocial }}</strong><small>{{ company.natureza }}</small></div></section>

    <section class="prototype-card partners-workspace">
      <div class="card-title-row"><h2 class="card-heading"><app-icon name="users"/>Integrantes</h2><button class="btn primary" (click)="showForm=!showForm"><app-icon name="plus"/>Incluir integrante</button></div>
      <div class="inline-editor" *ngIf="showForm">
        <div class="registration-grid">
          <label class="field-group field-span-2"><span>Nome / Razão Social</span><input [(ngModel)]="newPartner.nome"></label>
          <label class="field-group"><span>CPF/CNPJ</span><input [(ngModel)]="newPartner.documento"></label>
          <label class="field-group"><span>Tipo de relação</span><select [(ngModel)]="newPartner.qualificacao"><option>Sócio</option><option>Acionista</option><option>Administrador</option><option>Diretor</option><option>Presidente</option><option>Responsável</option></select></label>
          <label class="field-group"><span>Participação</span><input [(ngModel)]="newPartner.participacao"></label>
          <label class="field-group"><span>Data de entrada</span><input [(ngModel)]="newPartner.entrada" placeholder="dd/mm/aaaa"></label>
        </div>
        <div class="open-warning"><app-icon name="info"/><p>A correlação definitiva entre natureza jurídica e qualificações ainda precisa ser validada com a área de negócio.</p></div>
        <div class="panel-actions end-only"><button class="btn outline" (click)="showForm=false">Cancelar</button><button class="btn primary" (click)="add()">Adicionar</button></div>
      </div>

      <div class="data-table-wrap"><table class="data-table"><thead><tr><th>Nome / Razão Social</th><th>CPF/CNPJ</th><th>Tipo de relação</th><th>Participação</th><th>Entrada</th><th>Saída</th><th>Status</th><th>Ações</th></tr></thead><tbody>
        <tr *ngFor="let partner of company.socios"><td>{{ partner.nome }}</td><td>{{ partner.documento }}</td><td>{{ partner.qualificacao }}</td><td>{{ partner.participacao }}</td><td>{{ partner.entrada }}</td><td>{{ partner.saida || '—' }}</td><td><span class="status-chip" [class.active]="partner.atual" [class.closed]="!partner.atual">{{ partner.atual ? 'Ativo' : 'Encerrado' }}</span></td><td><button *ngIf="partner.atual" class="btn outline small" (click)="close(partner.id)">Registrar saída</button></td></tr>
      </tbody></table></div>
    </section>
  `
})
export class PartnersPageComponent {
  readonly store = inject(PrototypeStore);
  private readonly route = inject(ActivatedRoute);
  showForm = false;
  newPartner = { nome: '', documento: '', qualificacao: 'Sócio', participacao: '', entrada: '' };

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) this.store.selectCompany(id);
  }

  get company(): Company { return this.store.selectedCompany; }

  add(): void {
    if (!this.newPartner.nome.trim() || !this.newPartner.entrada.trim()) {
      this.store.notify('Informe pelo menos nome e data de entrada.');
      return;
    }
    this.store.addPartner(this.newPartner);
    this.newPartner = { nome: '', documento: '', qualificacao: 'Sócio', participacao: '', entrada: '' };
    this.showForm = false;
  }

  close(id: number): void {
    const date = window.prompt('Informe a data de saída (dd/mm/aaaa):', new Date().toLocaleDateString('pt-BR'));
    if (date) this.store.closePartner(id, date);
  }
}
