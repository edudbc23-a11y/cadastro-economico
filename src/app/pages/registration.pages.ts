import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, ParamMap, Router, RouterLink } from '@angular/router';
import { Company, JudicialAccessForm, PrototypeStore } from '../core/prototype.store';
import { IconComponent } from '../shared-icon.component';
import { OpenRegistrationSectionComponent } from './open-registration-section.component';

@Component({
  standalone: true,
  selector: 'app-judicial-unlock',
  imports: [CommonModule, FormsModule, RouterLink, IconComponent],
  template: `
    <div class="breadcrumbs"><span>Cadastro Econômico</span><app-icon name="chevron-right"/><span>Cadastro Unificado</span><app-icon name="chevron-right"/><strong>Desbloqueio judicial</strong></div>
    <div class="page-top-row"><div><h1 class="page-title">Registro de desbloqueio judicial</h1><p class="page-subtitle">Passagem obrigatória antes do Cadastro Unificado. Todos os campos são opcionais no protótipo.</p></div><a class="btn outline" [routerLink]="['/painel/empresa',company.id]">Voltar ao painel</a></div>

    <section class="prototype-card judicial-process-card">
      <div class="judicial-process-heading">
        <span class="round-icon large"><app-icon name="lock"/></span>
        <div>
          <span class="small-kicker">FLUXO EXCEPCIONAL</span>
          <h2>Desbloqueio judicial</h2>
          <p>O acesso ao Cadastro Unificado passa por esta etapa para registrar o contexto da operação e apoiar a auditoria.</p>
        </div>
        <span class="optional-badge">Passagem obrigatória · campos opcionais</span>
      </div>

      <div class="judicial-stepper" aria-label="Etapas do registro de desbloqueio judicial">
        <div class="judicial-step-item">
          <span class="judicial-step-number">1</span>
          <div><strong>Identificar decisão judicial</strong><small>Informar o número do processo, quando aplicável.</small></div>
        </div>
        <div class="judicial-step-item">
          <span class="judicial-step-number">2</span>
          <div><strong>Anexar processo</strong><small>Selecionar o documento para referência da auditoria.</small></div>
        </div>
        <div class="judicial-step-item">
          <span class="judicial-step-number">3</span>
          <div><strong>Identificar servidor autorizado</strong><small>Registrar nome, matrícula ou perfil informado.</small></div>
        </div>
        <div class="judicial-step-item">
          <span class="judicial-step-number">4</span>
          <div><strong>Executar alteração</strong><small>O Cadastro Unificado será liberado após esta passagem.</small></div>
        </div>
        <div class="judicial-step-item">
          <span class="judicial-step-number">5</span>
          <div><strong>Registrar auditoria</strong><small>Guardar o acesso para consulta posterior no histórico.</small></div>
        </div>
      </div>
    </section>

    <div class="judicial-content-layout">
      <section class="prototype-card judicial-form-card">
        <div class="card-title-row"><h2 class="card-heading"><app-icon name="document"/>Informações para auditoria</h2><span class="optional-badge">Todos os campos são opcionais</span></div>
        <div class="company-mini-context"><app-icon name="building"/><div><span>Empresa selecionada</span><strong>{{ company.razaoSocial }}</strong><small>{{ company.cnpj }} · IM {{ company.inscricao }}</small></div></div>
        <div class="registration-grid two judicial-form-grid">
          <label class="field-group"><span>Número do processo</span><input [(ngModel)]="form.numeroProcesso" placeholder="Informe quando aplicável"></label>
          <label class="field-group"><span>Servidor autorizado</span><input [(ngModel)]="form.servidorAutorizado" placeholder="Nome, matrícula ou perfil"></label>
          <label class="field-group field-span-2"><span>Anexo do processo</span><input type="file" (change)="onFile($event)"><small class="field-help">O protótipo registra somente o nome do arquivo.</small></label>
          <label class="field-group field-span-2"><span>Justificativa</span><textarea rows="4" [(ngModel)]="form.justificativa" placeholder="Descreva a autorização ou deixe em branco"></textarea></label>
          <label class="field-group"><span>Valor anterior</span><input [(ngModel)]="form.valorAnterior" placeholder="Opcional"></label>
          <label class="field-group"><span>Novo valor</span><input [(ngModel)]="form.novoValor" placeholder="Opcional"></label>
        </div>
        <div class="open-warning"><app-icon name="info"/><p>O usuário pode continuar sem preencher os campos. Mesmo assim, a passagem por esta etapa será registrada no histórico e na auditoria judicial.</p></div>
        <div class="panel-actions split"><button class="btn outline" (click)="clear()"><app-icon name="refresh"/>Limpar</button><button class="btn primary" (click)="continue()"><app-icon name="shield"/>Registrar passagem e continuar</button></div>
      </section>

      <aside class="right-rail judicial-rail">
        <section class="rail-card">
          <h3><app-icon name="shield"/>O que será registrado</h3>
          <ul class="check-list">
            <li>Empresa selecionada para alteração</li>
            <li>Data e hora da passagem</li>
            <li>Dados opcionais informados pelo usuário</li>
            <li>Destino acessado no Cadastro Unificado</li>
          </ul>
        </section>
        <section class="rail-card">
          <h3><app-icon name="info"/>Orientação</h3>
          <p class="rail-text">Esta etapa não bloqueia o acesso quando os campos estiverem vazios. Ela existe para manter um ponto de registro antes da manutenção cadastral.</p>
          <a [routerLink]="['/historico/empresa',company.id,'auditoria-judicial']">Consultar auditoria judicial<app-icon name="chevron-right"/></a>
        </section>
      </aside>
    </div>
  `
})
export class JudicialUnlockComponent {
  readonly store = inject(PrototypeStore);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  form: JudicialAccessForm = { numeroProcesso: '', nomeAnexo: '', servidorAutorizado: '', justificativa: '', valorAnterior: '', novoValor: '' };

  get company(): Company { return this.store.selectedCompany; }

  onFile(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.form.nomeAnexo = input.files?.[0]?.name ?? '';
  }

  clear(): void {
    this.form = { numeroProcesso: '', nomeAnexo: '', servidorAutorizado: '', justificativa: '', valorAnterior: '', novoValor: '' };
  }

  continue(): void {
    const redirect = this.route.snapshot.queryParamMap.get('redirect') || this.store.judicialDestination() || `/cadastro-unificado/empresa/${this.company.id}/dados-gerais`;
    this.store.registerJudicialAccess(this.form, redirect);
    void this.router.navigateByUrl(redirect);
  }
}

interface RegistrationTab {
  key: string;
  label: string;
}

@Component({
  standalone: true,
  selector: 'app-unified-registration',
  imports: [CommonModule, FormsModule, RouterLink, IconComponent, OpenRegistrationSectionComponent],
  template: `
    <div class="breadcrumbs"><span>Cadastro Econômico</span><app-icon name="chevron-right"/><span>Cadastro Unificado</span><app-icon name="chevron-right"/><strong>{{ sectionLabel }}</strong></div>
    <div class="page-top-row"><div><h1 class="page-title">Cadastro Unificado</h1><p class="page-subtitle">Manutenção cadastral em fluxo único, preservando as capacidades antigas.</p></div></div>

    <section class="prototype-card registration-company-card">
      <span class="company-avatar"><app-icon name="building"/></span>
      <div><span>Nome empresarial</span><strong>{{ company.razaoSocial }}</strong><span>Nome fantasia</span><strong>{{ company.nomeFantasia }}</strong></div>
      <div><span>CNPJ</span><strong>{{ company.cnpj }}</strong><span>Inscrição Municipal</span><strong>{{ company.inscricao }}</strong></div>
      <div><span>Situação</span><span class="status-chip" [class.active]="company.situacao === 'Ativa'" [class.suspended]="company.situacao === 'Suspensa'" [class.closed]="company.situacao === 'Baixada'">{{ company.situacao }}</span><span>Origem</span><strong>{{ company.origem }}</strong></div>
      <div class="registration-buttons"><div><button class="btn outline" (click)="store.notify('Rascunho simulado salvo no navegador.')"><app-icon name="save"/>Salvar rascunho</button><button class="btn primary" [disabled]="!canSave" (click)="save()"><app-icon name="save"/>Salvar alterações</button></div><a class="btn outline neutral" [routerLink]="['/painel/empresa',company.id]"><app-icon name="chevron-left"/>Voltar ao painel</a></div>
    </section>

    <div class="registration-layout">
      <main>
        <section class="prototype-card registration-workspace">
          <nav class="wide-tabs">
            <a *ngFor="let tab of tabs" [routerLink]="['/cadastro-unificado/empresa',company.id,tab.key]" [class.active]="section === tab.key">{{ tab.label }}</a>
          </nav>

          <div class="registration-section" [ngSwitch]="section">
            <ng-container *ngSwitchCase="'dados-gerais'">
              <div class="registration-grid">
                <label class="field-group"><span>Tipo Pessoa</span><input [value]="company.tipoPessoa" readonly></label>
                <label class="field-group"><span>Inscrição Municipal</span><input [value]="company.inscricao" readonly></label>
                <label class="field-group"><span>CNPJ</span><input [value]="company.cnpj" readonly></label>
                <label class="field-group"><span>Situação</span><input [value]="company.situacao" readonly></label>
                <label class="field-group field-span-2"><span>Natureza Jurídica</span><input [(ngModel)]="natureza"></label>
                <label class="field-group field-span-2"><span>Nome Empresarial</span><input [(ngModel)]="razaoSocial"></label>
                <label class="field-group"><span>Nome Fantasia</span><input [(ngModel)]="nomeFantasia"></label>
                <label class="field-group"><span>Data de Registro</span><input [(ngModel)]="dataRegistro"></label>
                <label class="field-group"><span>Capital Social</span><input [(ngModel)]="capitalSocial"></label>
                <label class="field-group"><span>Tipo de Estabelecimento</span><input [(ngModel)]="tipoEstabelecimento"></label>
              </div>
            </ng-container>

            <ng-container *ngSwitchCase="'enderecos'">
              <div class="registration-grid">
                <label class="field-group field-span-2"><span>Logradouro</span><input [(ngModel)]="endereco"></label>
                <label class="field-group"><span>Número</span><input [(ngModel)]="numero"></label>
                <label class="field-group"><span>Bairro</span><input [(ngModel)]="bairro"></label>
                <label class="field-group field-span-2"><span>Município / UF</span><input [(ngModel)]="cidade"></label>
                <label class="field-group"><span>CEP</span><input [(ngModel)]="cep"></label>
              </div>
              <div class="open-warning"><app-icon name="info"/><p>A tela deverá abranger endereço e correspondência. Tipos de endereço, validações e relações com inscrição imobiliária ainda precisam ser detalhados.</p></div>
            </ng-container>

            <ng-container *ngSwitchCase="'contatos'">
              <div class="registration-grid two">
                <label class="field-group"><span>E-mail</span><input [(ngModel)]="email"></label>
                <label class="field-group"><span>Telefone</span><input [(ngModel)]="telefone"></label>
              </div>
              <div class="open-warning"><app-icon name="info"/><p>Os contatos oficiais devem ser preservados. A definição de contatos complementares, quantidade e peso jurídico permanece pendente de validação.</p></div>
            </ng-container>

            <ng-container *ngSwitchCase="'atividades'">
              <div class="registration-grid two">
                <label class="field-group"><span>CNAE</span><input [(ngModel)]="cnae"></label>
                <label class="field-group"><span>Atividade econômica</span><input [(ngModel)]="atividade"></label>
                <label class="field-group field-span-2"><span>Objeto social</span><textarea rows="6" [(ngModel)]="objetoSocial" placeholder="Texto demonstrativo para validar o histórico do objeto social"></textarea></label>
              </div>
              <div class="open-warning"><app-icon name="history"/><p>Ao salvar, a alteração demonstrativa será registrada no histórico. Regras de atividade principal, secundárias e origem ainda precisam ser detalhadas.</p></div>
            </ng-container>

            <ng-container *ngSwitchCase="'responsaveis'">
              <app-open-registration-section title="Responsáveis" oldScreen="Alteração Cadastral Completa — aba Responsáveis" description="Tipos de responsável, dados, vigências, origem e relação com integrantes ainda precisam ser levantados."/>
            </ng-container>

            <ng-container *ngSwitchCase="'integrantes'">
              <div class="card-title-row"><h2 class="card-heading"><app-icon name="users"/>Integrantes vinculados</h2><a class="btn outline" [routerLink]="['/historico/empresa',company.id,'quadro-societario']">Abrir quadro societário completo</a></div>
              <div class="data-table-wrap"><table class="data-table"><thead><tr><th>Nome</th><th>Documento</th><th>Qualificação</th><th>Entrada</th><th>Saída</th><th>Status</th></tr></thead><tbody><tr *ngFor="let partner of company.socios"><td>{{ partner.nome }}</td><td>{{ partner.documento }}</td><td>{{ partner.qualificacao }}</td><td>{{ partner.entrada }}</td><td>{{ partner.saida || '—' }}</td><td><span class="status-chip" [class.active]="partner.atual" [class.closed]="!partner.atual">{{ partner.atual ? 'Ativo' : 'Encerrado' }}</span></td></tr></tbody></table></div>
              <div class="open-warning"><app-icon name="info"/><p>Esta área deve utilizar a mesma base do Quadro Societário para evitar divergências. A manutenção principal está representada no hub de Histórico e Quadro Societário.</p></div>
            </ng-container>

            <ng-container *ngSwitchCase="'funcionamento'">
              <div class="registration-grid two">
                <label class="field-group"><span>Tipo de estabelecimento</span><input [(ngModel)]="tipoEstabelecimento"></label>
                <label class="check-field standalone"><input type="checkbox" [(ngModel)]="unidadeProdutiva"><span>Unidade produtiva</span></label>
              </div>
              <app-open-registration-section title="Área, publicidade e horário de funcionamento" oldScreen="Alteração de Publicidades e Horário de Funcionamento" description="Campos, regras, unidades, períodos e efeitos ainda precisam ser levantados."/>
            </ng-container>

            <ng-container *ngSwitchCase="'dados-fiscais'">
              <div class="registration-grid two">
                <label class="field-group"><span>Regime atual</span><input [value]="company.regime" readonly></label>
                <label class="field-group"><span>Situação fiscal</span><input [value]="company.fiscal" readonly></label>
              </div>
              <app-open-registration-section title="Dados fiscais" oldScreen="Alteração de Dados Fiscais / aba Fisco" description="Campos, perfis, origens, vigências e impactos tributários permanecem em levantamento."/>
            </ng-container>

            <ng-container *ngSwitchCase="'situacao-cadastral'">
              <div class="value-banner"><span>Situação atual</span><strong>{{ company.situacao }}</strong></div>
              <app-open-registration-section title="Alteração de situação cadastral" oldScreen="Alteração de Situação Cadastral" description="Situações, transições, motivos, datas, documentos, efeitos e permissões devem ser levantados antes da implementação."/>
            </ng-container>
          </div>
        </section>
      </main>

      <aside class="right-rail">
        <section class="rail-card"><h3>Auditoria de acesso</h3><div class="audit-ok"><app-icon name="shield"/><div><strong>Passagem registrada</strong><small>O acesso ao Cadastro Unificado ocorreu pelo fluxo de desbloqueio.</small></div></div><a [routerLink]="['/historico/empresa',company.id,'auditoria-judicial']">Consultar auditoria<app-icon name="chevron-right"/></a></section>
        <section class="rail-card"><h3>Telas antigas relacionadas</h3><ul class="legacy-list"><li *ngFor="let old of oldScreens">{{ old }}</li></ul></section>
      </aside>
    </div>
  `
})
export class UnifiedRegistrationComponent {
  readonly store = inject(PrototypeStore);
  private readonly route = inject(ActivatedRoute);

  readonly tabs: RegistrationTab[] = [
    { key: 'dados-gerais', label: 'Dados gerais' }, { key: 'enderecos', label: 'Endereço / Corresp.' }, { key: 'contatos', label: 'Contatos' },
    { key: 'atividades', label: 'Objeto / Atividades' }, { key: 'responsaveis', label: 'Responsáveis' }, { key: 'integrantes', label: 'Integrantes' },
    { key: 'funcionamento', label: 'Área / Func.' }, { key: 'dados-fiscais', label: 'Fiscal' }, { key: 'situacao-cadastral', label: 'Situação cadastral' }
  ];

  section = 'dados-gerais';
  razaoSocial = ''; nomeFantasia = ''; natureza = ''; dataRegistro = ''; capitalSocial = ''; tipoEstabelecimento = '';
  endereco = ''; numero = ''; bairro = ''; cidade = ''; cep = ''; email = ''; telefone = '';
  cnae = ''; atividade = ''; objetoSocial = ''; unidadeProdutiva = false;

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) this.store.selectCompany(id);
    this.syncForm();
    this.route.paramMap.subscribe((params: ParamMap) => { this.section = params.get('secao') ?? 'dados-gerais'; this.syncForm(); });
  }

  get company(): Company { return this.store.selectedCompany; }
  get sectionLabel(): string { return this.tabs.find(tab => tab.key === this.section)?.label ?? 'Cadastro'; }
  get canSave(): boolean { return ['dados-gerais', 'enderecos', 'contatos', 'atividades', 'funcionamento'].includes(this.section); }

  get oldScreens(): string[] {
    const map: Record<string, string[]> = {
      'dados-gerais': ['Alteração Cadastral Completa', 'Alteração de Dados Gerais'],
      enderecos: ['Alteração Cadastral Completa — endereço', 'Alteração de Dados de Endereço'],
      contatos: ['Alteração Cadastral Completa — contatos', 'Alteração de Contatos'],
      atividades: ['Alteração Cadastral Completa — atividades', 'Alteração de Objeto Social e Atividade Econômica'],
      responsaveis: ['Alteração Cadastral Completa — responsáveis'], integrantes: ['Alteração Cadastral Completa — integrantes', 'Manutenção de Quadro Societário'],
      funcionamento: ['Alteração Cadastral Completa — área/funcionamento', 'Alteração de Publicidades e Horário de Funcionamento'],
      'dados-fiscais': ['Alteração Cadastral Completa — fisco', 'Alteração de Dados Fiscais'], 'situacao-cadastral': ['Alteração de Situação Cadastral']
    };
    return map[this.section] ?? [];
  }

  save(): void {
    if (this.section === 'dados-gerais') this.store.updateCompany({ razaoSocial: this.razaoSocial, nomeFantasia: this.nomeFantasia, natureza: this.natureza, dataRegistro: this.dataRegistro, capitalSocial: this.capitalSocial, tipoEstabelecimento: this.tipoEstabelecimento }, 'Dados gerais atualizados');
    if (this.section === 'enderecos') this.store.updateCompany({ endereco: this.endereco, numero: this.numero, bairro: this.bairro, cidade: this.cidade, cep: this.cep }, 'Endereço atualizado');
    if (this.section === 'contatos') this.store.updateCompany({ email: this.email, telefone: this.telefone }, 'Contatos atualizados');
    if (this.section === 'atividades') {
      this.store.updateCompany({ cnae: this.cnae, atividade: this.atividade }, 'Objeto social e atividades atualizados');
      if (this.objetoSocial.trim()) this.store.addHistory('Objeto social', 'Objeto social', 'Versão anterior', this.objetoSocial, 'Versão demonstrativa registrada', 'USUÁRIO.DEMONSTRAÇÃO', 'Municipal');
    }
    if (this.section === 'funcionamento') this.store.updateCompany({ tipoEstabelecimento: this.tipoEstabelecimento, unidadeProdutiva: this.unidadeProdutiva }, 'Dados de funcionamento atualizados');
  }

  private syncForm(): void {
    const c = this.company;
    this.razaoSocial = c.razaoSocial; this.nomeFantasia = c.nomeFantasia; this.natureza = c.natureza; this.dataRegistro = c.dataRegistro;
    this.capitalSocial = c.capitalSocial; this.tipoEstabelecimento = c.tipoEstabelecimento; this.endereco = c.endereco; this.numero = c.numero;
    this.bairro = c.bairro; this.cidade = c.cidade; this.cep = c.cep; this.email = c.email; this.telefone = c.telefone;
    this.cnae = c.cnae; this.atividade = c.atividade; this.unidadeProdutiva = c.unidadeProdutiva;
  }
}

@Component({
  standalone: true,
  selector: 'app-special-registration',
  imports: [CommonModule, RouterLink, IconComponent],
  template: `
    <div class="breadcrumbs"><span>Cadastro Unificado</span><app-icon name="chevron-right"/><strong>{{ config.title }}</strong></div>
    <div class="page-top-row"><div><h1 class="page-title">{{ config.title }}</h1><p class="page-subtitle">{{ config.subtitle }}</p></div><a class="btn outline" [routerLink]="['/painel/empresa',store.selectedCompanyId()]">Voltar ao painel</a></div>
    <section class="prototype-card compact-company-context"><span class="round-icon small"><app-icon name="shield"/></span><div><strong>Passagem pelo desbloqueio registrada</strong><small>Esta capacidade foi acessada pelo fluxo obrigatório de auditoria.</small></div></section>
    <section class="prototype-card open-content"><span class="round-icon"><app-icon [name]="config.icon"/></span><h2>Funcionalidade em levantamento</h2><p>{{ config.description }}</p><div class="legacy-path"><strong>Telas antigas relacionadas:</strong><span *ngFor="let old of config.oldScreens">{{ old }}</span></div></section>
  `
})
export class SpecialRegistrationComponent {
  readonly store = inject(PrototypeStore);
  private readonly route = inject(ActivatedRoute);
  config = this.getConfig('novo-contribuinte');

  constructor() {
    this.route.paramMap.subscribe((params: ParamMap) => this.config = this.getConfig(params.get('tipo') ?? 'novo-contribuinte'));
  }

  private getConfig(key: string): { title: string; subtitle: string; description: string; icon: string; oldScreens: string[] } {
    const configs: Record<string, { title: string; subtitle: string; description: string; icon: string; oldScreens: string[] }> = {
      'novo-contribuinte': { title: 'Novo contribuinte', subtitle: 'Entrada específica do Cadastro Unificado.', description: 'Tipos de pessoa, etapas, campos, documentos, integrações e condições para cadastro manual ainda precisam ser levantados.', icon: 'plus', oldScreens: ['Cadastro Novo Contribuinte'] },
      'nao-estabelecido': { title: 'Contribuinte não estabelecido', subtitle: 'Caso especial do Cadastro Unificado.', description: 'Conceito, tipos aceitos, campos, regras, documentos e diferenças para o contribuinte comum permanecem em levantamento.', icon: 'building', oldScreens: ['Cadastro de contribuintes não estabelecidos'] },
      subunidade: { title: 'Cadastro de subunidade', subtitle: 'Caso especial vinculado a matriz ou cadastro principal.', description: 'Autorização, vínculo com matriz, campos, situação, vigência e regras específicas permanecem em levantamento.', icon: 'layers', oldScreens: ['Cadastro de Subunidades'] },
      'extra-cadastro': { title: 'Extra Cadastro', subtitle: 'Capacidades antigas incorporadas ao Cadastro Unificado.', description: 'Todos os campos, operações, dependências e históricos do Extra Cadastro precisam ser levantados antes da retirada do módulo separado.', icon: 'database', oldScreens: ['Inclusão Extra Cadastro', 'Alteração de Extra Cadastro'] },
      'correcao-sem-cpf-cnpj': { title: 'Correção de pessoas sem CPF/CNPJ', subtitle: 'Capacidade antiga preservada como fluxo em levantamento.', description: 'Finalidade, critérios, dados alterados, validações, riscos e auditoria ainda não foram detalhados.', icon: 'edit', oldScreens: ['Correção de Pessoas sem CPF/CNPJ'] }
    };
    return configs[key] ?? configs['novo-contribuinte'];
  }
}
