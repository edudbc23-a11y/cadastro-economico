import { effect, Injectable, signal } from '@angular/core';

export type Profile = 'prefeitura' | 'contribuinte';
export type CompanyStatus = 'Ativa' | 'Suspensa' | 'Baixada';

export interface Partner {
  id: number;
  nome: string;
  documento: string;
  qualificacao: string;
  participacao: string;
  entrada: string;
  saida?: string;
  atual: boolean;
}

export interface HistoryEntry {
  id: number;
  data: string;
  tipo: string;
  campo: string;
  antes: string;
  depois: string;
  descricao: string;
  responsavel: string;
  origem: string;
}

export interface JudicialAudit {
  id: number;
  data: string;
  destino: string;
  numeroProcesso: string;
  nomeAnexo: string;
  servidorAutorizado: string;
  justificativa: string;
  valorAnterior: string;
  novoValor: string;
  usuario: string;
}

export interface Company {
  id: number;
  cnpj: string;
  inscricao: string;
  raizCnpj: string;
  razaoSocial: string;
  nomeFantasia: string;
  situacao: CompanyStatus;
  fiscal: string;
  motivoBaixa: string;
  natureza: string;
  regime: string;
  tipoPessoa: 'Jurídica' | 'Física' | 'Imóvel';
  endereco: string;
  numero: string;
  bairro: string;
  cidade: string;
  cep: string;
  email: string;
  telefone: string;
  origem: string;
  cnae: string;
  atividade: string;
  dataRegistro: string;
  capitalSocial: string;
  tipoEstabelecimento: string;
  unidadeProdutiva: boolean;
  credenciamento: string;
  pendencias: string[];
  ocorrencias: string[];
  vinculos: string[];
  socios: Partner[];
  historico: HistoryEntry[];
  auditoriasJudiciais: JudicialAudit[];
  recadastramento: string;
}

export interface JudicialAccessForm {
  numeroProcesso: string;
  nomeAnexo: string;
  servidorAutorizado: string;
  justificativa: string;
  valorAnterior: string;
  novoValor: string;
}

const makeHistory = (
  id: number,
  data: string,
  tipo: string,
  campo: string,
  antes: string,
  depois: string,
  descricao: string,
  responsavel: string,
  origem: string
): HistoryEntry => ({ id, data, tipo, campo, antes, depois, descricao, responsavel, origem });

const INITIAL_COMPANIES: Company[] = [
  {
    id: 1,
    cnpj: '23.439.693/0001-19', inscricao: '98765436', raizCnpj: '23.439.693',
    razaoSocial: 'CRECHE ESCOLA SINGULAR LTDA', nomeFantasia: 'CRECHE ESCOLA SINGULAR',
    situacao: 'Ativa', fiscal: 'Regular', motivoBaixa: '', natureza: '2062 - Sociedade Empresarial Limitada',
    regime: 'Normal', tipoPessoa: 'Jurídica', endereco: 'Rua das Flores', numero: '123', bairro: 'Centro',
    cidade: 'São Luís - MA', cep: '65010-020', email: 'contato@singular.exemplo', telefone: '(98) 99111-1001',
    origem: 'B-Cadastro', cnae: '8511-2/00', atividade: 'Educação infantil - creche', dataRegistro: '01/02/2021',
    capitalSocial: 'R$ 250.000,00', tipoEstabelecimento: 'Sede / Matriz', unidadeProdutiva: true,
    credenciamento: 'Ativo', pendencias: ['Comprovação de endereço pendente', 'Contato complementar não confirmado'],
    ocorrencias: ['Ocorrência cadastrada para conferência documental'], vinculos: ['Inscrição imobiliária 01020304'],
    socios: [
      { id: 1, nome: 'JOÃO PEDRO SILVA', documento: '123.456.789-00', qualificacao: 'Administrador', participacao: '100,00', entrada: '01/02/2021', atual: true },
      { id: 2, nome: 'MARIA DAS DORES LTDA', documento: '12.345.678/0001-90', qualificacao: 'Sócio', participacao: '50,00', entrada: '01/02/2021', atual: true },
      { id: 3, nome: 'ALFA PARTICIPAÇÕES LTDA', documento: '22.111.333/0001-10', qualificacao: 'Sócio', participacao: '25,00', entrada: '10/03/2021', saida: '15/06/2024', atual: false }
    ],
    historico: [
      makeHistory(1, '22/07/2026 14:32', 'Alteração cadastral', 'Situação Cadastral', 'Suspensa', 'Ativa', 'Situação cadastral atualizada', 'MARIA.SILVA', 'Municipal'),
      makeHistory(2, '20/07/2026 10:15', 'Alteração cadastral', 'Capital Social', 'R$ 150.000,00', 'R$ 250.000,00', 'Capital social atualizado', 'CARLOS.LIMA', 'Receita Federal'),
      makeHistory(3, '19/07/2026 09:50', 'Alteração cadastral', 'Endereço', 'Rua das Flores, 100', 'Rua das Flores, 123', 'Endereço principal atualizado', 'ANA.PAULA', 'Municipal'),
      makeHistory(4, '18/07/2026 08:20', 'Quadro societário', 'Inclusão de responsável', '—', 'JOÃO PEDRO SILVA', 'Responsável incluído', 'SISTEMA', 'B-Cadastro'),
      makeHistory(5, '15/07/2026 11:00', 'Objeto social', 'Objeto social', 'Educação infantil', 'Educação infantil e atividades pedagógicas', 'Objeto social atualizado', 'SISTEMA', 'B-Cadastro')
    ],
    auditoriasJudiciais: [], recadastramento: 'Sem solicitação em andamento'
  },
  {
    id: 2,
    cnpj: '04.987.654/0001-21', inscricao: '12345678', raizCnpj: '04.987.654',
    razaoSocial: 'ALFA COMÉRCIO E SERVIÇOS LTDA', nomeFantasia: 'ALFA SOLUÇÕES', situacao: 'Ativa', fiscal: 'Regular', motivoBaixa: '',
    natureza: '2062 - Sociedade Empresarial Limitada', regime: 'Simples Nacional', tipoPessoa: 'Jurídica',
    endereco: 'Avenida dos Holandeses', numero: '1000', bairro: 'Calhau', cidade: 'São Luís - MA', cep: '65071-380',
    email: 'contato@alfasolucoes.exemplo', telefone: '(98) 99222-2002', origem: 'Receita Federal', cnae: '6201-5/01',
    atividade: 'Desenvolvimento de programas de computador', dataRegistro: '12/03/2018', capitalSocial: 'R$ 100.000,00',
    tipoEstabelecimento: 'Sede / Matriz', unidadeProdutiva: true, credenciamento: 'Ativo', pendencias: [], ocorrencias: [],
    vinculos: ['Atividade licenciada 6201-5/01'], socios: [{ id: 4, nome: 'FERNANDO ALVES', documento: '111.222.333-44', qualificacao: 'Sócio-administrador', participacao: '100,00', entrada: '12/03/2018', atual: true }],
    historico: [makeHistory(6, '18/07/2026 11:10', 'Contato', 'Telefone', '(98) 3000-0000', '(98) 99222-2002', 'Telefone atualizado', 'SERVIDOR.TESTE', 'Municipal')],
    auditoriasJudiciais: [], recadastramento: 'Em análise cadastral'
  },
  {
    id: 3,
    cnpj: '11.222.333/0001-44', inscricao: '87654321', raizCnpj: '11.222.333',
    razaoSocial: 'BETA TECNOLOGIA LTDA', nomeFantasia: 'BETA TECH', situacao: 'Suspensa', fiscal: 'Com pendências', motivoBaixa: '',
    natureza: '2062 - Sociedade Empresarial Limitada', regime: 'Normal', tipoPessoa: 'Jurídica', endereco: 'Rua do Sol', numero: '50', bairro: 'Centro',
    cidade: 'São Luís - MA', cep: '65020-590', email: 'financeiro@betatech.exemplo', telefone: '(98) 99333-3003', origem: 'Municipal',
    cnae: '6204-0/00', atividade: 'Consultoria em tecnologia da informação', dataRegistro: '07/08/2020', capitalSocial: 'R$ 80.000,00',
    tipoEstabelecimento: 'Sede / Matriz', unidadeProdutiva: false, credenciamento: 'Em análise', pendencias: ['Situação cadastral requer análise'],
    ocorrencias: ['Suspensão registrada no cadastro municipal'], vinculos: [], socios: [{ id: 5, nome: 'BETA PARTICIPAÇÕES LTDA', documento: '55.444.333/0001-22', qualificacao: 'Sócio', participacao: '100,00', entrada: '07/08/2020', atual: true }],
    historico: [makeHistory(7, '10/07/2026 16:00', 'Situação', 'Situação Cadastral', 'Ativa', 'Suspensa', 'Situação alterada para suspensa', 'SISTEMA', 'Municipal')],
    auditoriasJudiciais: [], recadastramento: 'Aguardando documentos'
  },
  {
    id: 4,
    cnpj: '30.145.789/0001-08', inscricao: '10293847', raizCnpj: '30.145.789',
    razaoSocial: 'ASSOCIAÇÃO CULTURAL SÃO LUÍS', nomeFantasia: 'CASA DA CULTURA', situacao: 'Ativa', fiscal: 'Regular', motivoBaixa: '',
    natureza: '3999 - Associação Privada', regime: 'Imune / Isenta', tipoPessoa: 'Jurídica', endereco: 'Rua Portugal', numero: '210', bairro: 'Praia Grande',
    cidade: 'São Luís - MA', cep: '65010-480', email: 'secretaria@casadacultura.exemplo', telefone: '(98) 99444-4004', origem: 'B-Cadastro',
    cnae: '9493-6/00', atividade: 'Atividades de organizações associativas ligadas à cultura e à arte', dataRegistro: '03/05/2012', capitalSocial: 'Não se aplica',
    tipoEstabelecimento: 'Sede', unidadeProdutiva: true, credenciamento: 'Ativo', pendencias: [], ocorrencias: [], vinculos: [],
    socios: [
      { id: 6, nome: 'LÚCIA MARIA COSTA', documento: '321.654.987-00', qualificacao: 'Presidente', participacao: 'Não se aplica', entrada: '01/01/2025', atual: true },
      { id: 7, nome: 'PAULO HENRIQUE SOUSA', documento: '741.852.963-00', qualificacao: 'Diretor', participacao: 'Não se aplica', entrada: '01/01/2025', atual: true }
    ],
    historico: [makeHistory(8, '01/01/2025 09:00', 'Quadro societário', 'Diretoria', 'Diretoria anterior', 'Nova diretoria', 'Atualização de dirigentes', 'SISTEMA', 'B-Cadastro')],
    auditoriasJudiciais: [], recadastramento: 'Sem solicitação em andamento'
  },
  {
    id: 5,
    cnpj: '42.567.890/0001-55', inscricao: '56473829', raizCnpj: '42.567.890',
    razaoSocial: 'DELTA CONSTRUÇÕES E ENGENHARIA LTDA', nomeFantasia: 'DELTA ENGENHARIA', situacao: 'Ativa', fiscal: 'Com pendências', motivoBaixa: '',
    natureza: '2062 - Sociedade Empresarial Limitada', regime: 'Normal', tipoPessoa: 'Jurídica', endereco: 'Avenida Jerônimo de Albuquerque', numero: '1450', bairro: 'Cohafuma',
    cidade: 'São Luís - MA', cep: '65074-220', email: 'cadastro@deltaengenharia.exemplo', telefone: '(98) 99555-5005', origem: 'Receita Federal', cnae: '4120-4/00',
    atividade: 'Construção de edifícios', dataRegistro: '14/09/2016', capitalSocial: 'R$ 1.500.000,00', tipoEstabelecimento: 'Sede / Matriz', unidadeProdutiva: true,
    credenciamento: 'Ativo', pendencias: ['Licença vinculada vencida', 'Revisão de área construída'], ocorrencias: [], vinculos: ['Inscrição imobiliária 44556677'],
    socios: [{ id: 8, nome: 'RENATO MORAES', documento: '258.147.369-00', qualificacao: 'Sócio-administrador', participacao: '100,00', entrada: '14/09/2016', atual: true }],
    historico: [makeHistory(9, '02/07/2026 15:40', 'Pendência', 'Licença', 'Válida', 'Vencida', 'Licença marcada como vencida', 'SISTEMA', 'Integrada')],
    auditoriasJudiciais: [], recadastramento: 'Em análise cadastral'
  },
  {
    id: 6,
    cnpj: '18.765.432/0001-09', inscricao: '91827364', raizCnpj: '18.765.432',
    razaoSocial: 'CLÍNICA VIDA PLENA LTDA', nomeFantasia: 'VIDA PLENA', situacao: 'Ativa', fiscal: 'Regular', motivoBaixa: '',
    natureza: '2062 - Sociedade Empresarial Limitada', regime: 'Simples Nacional', tipoPessoa: 'Jurídica', endereco: 'Rua das Paparaúbas', numero: '88', bairro: 'São Francisco',
    cidade: 'São Luís - MA', cep: '65076-000', email: 'atendimento@vidaplena.exemplo', telefone: '(98) 99666-6006', origem: 'B-Cadastro', cnae: '8630-5/03',
    atividade: 'Atividade médica ambulatorial restrita a consultas', dataRegistro: '22/01/2019', capitalSocial: 'R$ 200.000,00', tipoEstabelecimento: 'Sede', unidadeProdutiva: true,
    credenciamento: 'Ativo', pendencias: [], ocorrencias: [], vinculos: ['Atividade licenciada 8630-5/03'],
    socios: [{ id: 9, nome: 'CARLA MENDES', documento: '852.741.963-00', qualificacao: 'Sócio-administrador', participacao: '100,00', entrada: '22/01/2019', atual: true }],
    historico: [makeHistory(10, '11/06/2026 09:30', 'Contato', 'E-mail', 'clinica@antigo.exemplo', 'atendimento@vidaplena.exemplo', 'E-mail atualizado', 'CARLA.MENDES', 'Municipal')],
    auditoriasJudiciais: [], recadastramento: 'Concluído em 11/06/2026'
  },
  {
    id: 7,
    cnpj: '07.654.321/0001-77', inscricao: '31415926', raizCnpj: '07.654.321',
    razaoSocial: 'COOPERATIVA DE TRANSPORTE ILHA', nomeFantasia: 'COOP ILHA', situacao: 'Ativa', fiscal: 'Regular', motivoBaixa: '',
    natureza: '2143 - Cooperativa', regime: 'Normal', tipoPessoa: 'Jurídica', endereco: 'Avenida Guajajaras', numero: '3000', bairro: 'São Cristóvão', cidade: 'São Luís - MA', cep: '65055-285',
    email: 'administracao@coopilha.exemplo', telefone: '(98) 99777-7007', origem: 'Receita Federal', cnae: '4929-9/01', atividade: 'Transporte rodoviário coletivo de passageiros',
    dataRegistro: '10/10/2010', capitalSocial: 'R$ 600.000,00', tipoEstabelecimento: 'Sede', unidadeProdutiva: true, credenciamento: 'Ativo', pendencias: [], ocorrencias: [], vinculos: [],
    socios: [
      { id: 10, nome: 'JORGE LIMA', documento: '951.753.852-00', qualificacao: 'Presidente', participacao: 'Não se aplica', entrada: '10/01/2024', atual: true },
      { id: 11, nome: 'MARCOS ALMEIDA', documento: '357.159.456-00', qualificacao: 'Diretor', participacao: 'Não se aplica', entrada: '10/01/2024', atual: true }
    ],
    historico: [makeHistory(11, '10/01/2024 08:00', 'Quadro societário', 'Gestão', 'Gestão anterior', 'Gestão 2024-2027', 'Nova gestão registrada', 'SISTEMA', 'Receita Federal')],
    auditoriasJudiciais: [], recadastramento: 'Sem solicitação em andamento'
  },
  {
    id: 8,
    cnpj: '55.123.456/0001-90', inscricao: '27182818', raizCnpj: '55.123.456',
    razaoSocial: 'HOTEL PRAIA GRANDE S.A.', nomeFantasia: 'HOTEL PRAIA GRANDE', situacao: 'Ativa', fiscal: 'Regular', motivoBaixa: '',
    natureza: '2054 - Sociedade Anônima Fechada', regime: 'Normal', tipoPessoa: 'Jurídica', endereco: 'Rua do Giz', numero: '310', bairro: 'Praia Grande', cidade: 'São Luís - MA', cep: '65010-680',
    email: 'fiscal@hotelpraiagrande.exemplo', telefone: '(98) 99888-8008', origem: 'B-Cadastro', cnae: '5510-8/01', atividade: 'Hotéis', dataRegistro: '05/12/2008',
    capitalSocial: 'R$ 4.000.000,00', tipoEstabelecimento: 'Sede / Matriz', unidadeProdutiva: true, credenciamento: 'Ativo', pendencias: [], ocorrencias: [], vinculos: ['Inscrição imobiliária 88990011'],
    socios: [
      { id: 12, nome: 'PRAIA GRANDE PARTICIPAÇÕES S.A.', documento: '90.876.543/0001-10', qualificacao: 'Acionista', participacao: '70,00', entrada: '05/12/2008', atual: true },
      { id: 13, nome: 'ANA BEATRIZ FERREIRA', documento: '159.357.258-00', qualificacao: 'Diretora', participacao: 'Não se aplica', entrada: '02/02/2023', atual: true }
    ],
    historico: [makeHistory(12, '02/02/2023 10:00', 'Quadro societário', 'Diretoria', 'Diretoria anterior', 'ANA BEATRIZ FERREIRA', 'Diretora registrada', 'SISTEMA', 'B-Cadastro')],
    auditoriasJudiciais: [], recadastramento: 'Sem solicitação em andamento'
  },
  {
    id: 9,
    cnpj: '66.777.888/0001-12', inscricao: '66778899', raizCnpj: '66.777.888',
    razaoSocial: 'MERCADO CENTRAL MARANHENSE LTDA', nomeFantasia: 'MERCADO CENTRAL', situacao: 'Suspensa', fiscal: 'Com pendências', motivoBaixa: '',
    natureza: '2062 - Sociedade Empresarial Limitada', regime: 'Simples Nacional', tipoPessoa: 'Jurídica', endereco: 'Avenida Kennedy', numero: '700', bairro: 'Fátima', cidade: 'São Luís - MA', cep: '65030-100',
    email: 'mercado@central.exemplo', telefone: '(98) 99999-9009', origem: 'Municipal', cnae: '4712-1/00', atividade: 'Comércio varejista de mercadorias em geral', dataRegistro: '09/09/2014',
    capitalSocial: 'R$ 90.000,00', tipoEstabelecimento: 'Sede', unidadeProdutiva: true, credenciamento: 'Suspenso', pendencias: ['Documentação cadastral incompleta'], ocorrencias: ['Suspensão por pendência cadastral'], vinculos: [],
    socios: [{ id: 14, nome: 'ROBERTO SANTOS', documento: '456.123.789-00', qualificacao: 'Sócio-administrador', participacao: '100,00', entrada: '09/09/2014', atual: true }],
    historico: [makeHistory(13, '03/07/2026 14:10', 'Situação', 'Situação cadastral', 'Ativa', 'Suspensa', 'Suspensão registrada', 'SERVIDOR.CE', 'Municipal')],
    auditoriasJudiciais: [], recadastramento: 'Aguardando contribuinte'
  },
  {
    id: 10,
    cnpj: '88.456.123/0001-34', inscricao: '44556677', raizCnpj: '88.456.123',
    razaoSocial: 'FUNDAÇÃO EDUCACIONAL HORIZONTE', nomeFantasia: 'HORIZONTE', situacao: 'Ativa', fiscal: 'Regular', motivoBaixa: '',
    natureza: '3069 - Fundação Privada', regime: 'Imune / Isenta', tipoPessoa: 'Jurídica', endereco: 'Rua Grande', numero: '1520', bairro: 'Centro', cidade: 'São Luís - MA', cep: '65020-250',
    email: 'diretoria@horizonte.exemplo', telefone: '(98) 98888-1010', origem: 'Receita Federal', cnae: '8531-7/00', atividade: 'Educação superior - graduação', dataRegistro: '15/04/2005',
    capitalSocial: 'Não se aplica', tipoEstabelecimento: 'Sede', unidadeProdutiva: true, credenciamento: 'Ativo', pendencias: [], ocorrencias: [], vinculos: [],
    socios: [
      { id: 15, nome: 'MARTA SOARES', documento: '741.963.852-00', qualificacao: 'Presidente', participacao: 'Não se aplica', entrada: '01/03/2026', atual: true },
      { id: 16, nome: 'LEONARDO COSTA', documento: '369.258.147-00', qualificacao: 'Diretor', participacao: 'Não se aplica', entrada: '01/03/2026', atual: true }
    ],
    historico: [makeHistory(14, '01/03/2026 08:30', 'Quadro societário', 'Direção', 'Direção anterior', 'Direção atual', 'Direção atualizada', 'SISTEMA', 'Receita Federal')],
    auditoriasJudiciais: [], recadastramento: 'Concluído em 01/03/2026'
  },
  {
    id: 11,
    cnpj: '15.951.753/0001-48', inscricao: '15975348', raizCnpj: '15.951.753',
    razaoSocial: 'EPSILON SERVIÇOS TEMPORÁRIOS LTDA', nomeFantasia: 'EPSILON TEMP', situacao: 'Ativa', fiscal: 'Regular', motivoBaixa: '',
    natureza: '2062 - Sociedade Empresarial Limitada', regime: 'Normal', tipoPessoa: 'Jurídica', endereco: 'Avenida Colares Moreira', numero: '444', bairro: 'Renascença', cidade: 'São Luís - MA', cep: '65075-441',
    email: 'cadastro@epsilontemp.exemplo', telefone: '(98) 97777-1111', origem: 'Extra Cadastro', cnae: '7820-5/00', atividade: 'Locação de mão de obra temporária', dataRegistro: '07/11/2022',
    capitalSocial: 'R$ 50.000,00', tipoEstabelecimento: 'Temporário', unidadeProdutiva: false, credenciamento: 'Ativo', pendencias: [], ocorrencias: [], vinculos: [],
    socios: [{ id: 17, nome: 'SÉRGIO NUNES', documento: '963.852.741-00', qualificacao: 'Administrador', participacao: '100,00', entrada: '07/11/2022', atual: true }],
    historico: [makeHistory(15, '07/11/2022 10:00', 'Inclusão', 'Extra Cadastro', '—', 'Cadastro incluído', 'Registro incluído no Extra Cadastro', 'SERVIDOR.CE', 'Municipal')],
    auditoriasJudiciais: [], recadastramento: 'Sem solicitação em andamento'
  },
  {
    id: 12,
    cnpj: '04.987.654/0002-02', inscricao: '22334455', raizCnpj: '04.987.654',
    razaoSocial: 'ALFA COMÉRCIO E SERVIÇOS LTDA - FILIAL NORTE', nomeFantasia: 'ALFA SOLUÇÕES NORTE', situacao: 'Baixada', fiscal: 'Encerrada', motivoBaixa: 'Baixa informada pela fonte oficial',
    natureza: '2062 - Sociedade Empresarial Limitada', regime: 'Simples Nacional', tipoPessoa: 'Jurídica', endereco: 'Avenida São Luís Rei de França', numero: '120', bairro: 'Turu', cidade: 'São Luís - MA', cep: '65065-470',
    email: 'filialnorte@alfasolucoes.exemplo', telefone: '(98) 96666-1212', origem: 'Receita Federal', cnae: '6201-5/01', atividade: 'Desenvolvimento de programas de computador', dataRegistro: '20/05/2020',
    capitalSocial: 'Vinculado à matriz', tipoEstabelecimento: 'Filial / Subunidade', unidadeProdutiva: true, credenciamento: 'Cancelado', pendencias: [], ocorrencias: ['Baixa registrada conforme origem oficial'], vinculos: ['Matriz 04.987.654/0001-21'],
    socios: [{ id: 18, nome: 'ALFA COMÉRCIO E SERVIÇOS LTDA', documento: '04.987.654/0001-21', qualificacao: 'Matriz', participacao: 'Não se aplica', entrada: '20/05/2020', saida: '30/06/2026', atual: false }],
    historico: [makeHistory(16, '30/06/2026 12:00', 'Situação', 'Situação cadastral', 'Ativa', 'Baixada', 'Baixa registrada pela fonte oficial', 'SISTEMA', 'Receita Federal')],
    auditoriasJudiciais: [], recadastramento: 'Encerrado'
  }
];

@Injectable({ providedIn: 'root' })
export class PrototypeStore {
  readonly profile = signal<Profile>('prefeitura');
  readonly selectedCompanyId = signal<number>(1);
  readonly toast = signal<string>('');
  readonly judicialSessionActive = signal<boolean>(false);
  readonly judicialDestination = signal<string>('');
  readonly companies = signal<Company[]>(this.loadCompanies());

  constructor() {
    const storedId = Number(this.safeStorageGet('ce-selected-company'));
    if (storedId && this.companies().some(company => company.id === storedId)) {
      this.selectedCompanyId.set(storedId);
    }

    effect(() => {
      this.safeStorageSet('ce-prototype-companies', JSON.stringify(this.companies()));
      this.safeStorageSet('ce-selected-company', String(this.selectedCompanyId()));
    });
  }

  get selectedCompany(): Company {
    return this.companies().find(company => company.id === this.selectedCompanyId()) ?? this.companies()[0];
  }

  companyById(id: number): Company {
    return this.companies().find(company => company.id === id) ?? this.selectedCompany;
  }

  setProfile(profile: Profile): void {
    this.profile.set(profile);
  }

  selectCompany(id: number): void {
    if (this.companies().some(company => company.id === id)) {
      this.selectedCompanyId.set(id);
      this.resetJudicialSession();
    }
  }

  notify(message: string): void {
    this.toast.set(message);
    window.setTimeout(() => this.toast.set(''), 3200);
  }

  beginJudicialFlow(destination: string): void {
    this.judicialSessionActive.set(false);
    this.judicialDestination.set(destination);
  }

  registerJudicialAccess(form: JudicialAccessForm, destination: string): void {
    const companyId = this.selectedCompanyId();
    const audit: JudicialAudit = {
      id: Date.now(),
      data: new Date().toLocaleString('pt-BR'),
      destino: destination,
      numeroProcesso: form.numeroProcesso.trim() || 'Não informado',
      nomeAnexo: form.nomeAnexo.trim() || 'Sem anexo',
      servidorAutorizado: form.servidorAutorizado.trim() || 'Não informado',
      justificativa: form.justificativa.trim() || 'Não informada',
      valorAnterior: form.valorAnterior.trim() || 'Não informado',
      novoValor: form.novoValor.trim() || 'Não informado',
      usuario: 'USUÁRIO.DEMONSTRAÇÃO'
    };

    this.companies.update(items => items.map(company => company.id === companyId ? {
      ...company,
      auditoriasJudiciais: [audit, ...company.auditoriasJudiciais],
      historico: [makeHistory(
        Date.now() + 1,
        audit.data,
        'Auditoria judicial',
        'Acesso ao Cadastro Unificado',
        audit.valorAnterior,
        audit.novoValor,
        `Acesso registrado para ${destination}`,
        audit.usuario,
        'Municipal'
      ), ...company.historico]
    } : company));

    this.judicialSessionActive.set(true);
    this.judicialDestination.set(destination);
    this.notify('Passagem pelo desbloqueio registrada para auditoria.');
  }

  resetJudicialSession(): void {
    this.judicialSessionActive.set(false);
    this.judicialDestination.set('');
  }

  updateCompany(update: Partial<Company>, description = 'Dados cadastrais atualizados'): void {
    const id = this.selectedCompanyId();
    this.companies.update(items => items.map(item => item.id === id ? { ...item, ...update } : item));
    this.addHistory('Alteração cadastral', 'Cadastro Unificado', '—', 'Atualizado', description, 'USUÁRIO.DEMONSTRAÇÃO', 'Municipal');
    this.notify('Alterações simuladas salvas com sucesso.');
  }

  addHistory(tipo: string, campo: string, antes: string, depois: string, descricao: string, responsavel: string, origem: string): void {
    const id = this.selectedCompanyId();
    const entry = makeHistory(Date.now(), new Date().toLocaleString('pt-BR'), tipo, campo, antes, depois, descricao, responsavel, origem);
    this.companies.update(items => items.map(item => item.id === id ? { ...item, historico: [entry, ...item.historico] } : item));
  }

  addPartner(partner: Omit<Partner, 'id' | 'atual'>): void {
    const id = this.selectedCompanyId();
    const ids = this.companies().flatMap(company => company.socios.map(item => item.id));
    const nextId = (ids.length ? Math.max(...ids) : 0) + 1;
    this.companies.update(items => items.map(item => item.id === id ? {
      ...item,
      socios: [...item.socios, { ...partner, id: nextId, atual: true }]
    } : item));
    this.addHistory('Quadro societário', 'Inclusão de integrante', '—', partner.nome, `Inclusão como ${partner.qualificacao}`, 'USUÁRIO.DEMONSTRAÇÃO', 'Municipal');
    this.notify('Integrante incluído no protótipo.');
  }

  closePartner(partnerId: number, exitDate: string): void {
    const id = this.selectedCompanyId();
    const partner = this.selectedCompany.socios.find(item => item.id === partnerId);
    this.companies.update(items => items.map(item => item.id === id ? {
      ...item,
      socios: item.socios.map(itemSocio => itemSocio.id === partnerId ? { ...itemSocio, atual: false, saida: exitDate } : itemSocio)
    } : item));
    if (partner) {
      this.addHistory('Quadro societário', 'Saída de integrante', partner.nome, `${partner.nome} - saída ${exitDate}`, 'Saída registrada sem excluir o histórico', 'USUÁRIO.DEMONSTRAÇÃO', 'Municipal');
    }
    this.notify('Saída registrada sem apagar o histórico.');
  }

  setRecadastramento(status: string): void {
    this.updateCompany({ recadastramento: status }, 'Situação do recadastramento atualizada');
  }

  resetDemoData(): void {
    this.companies.set(structuredClone(INITIAL_COMPANIES));
    this.selectedCompanyId.set(1);
    this.resetJudicialSession();
    this.notify('Dados fictícios restaurados.');
  }

  private loadCompanies(): Company[] {
    const stored = this.safeStorageGet('ce-prototype-companies');
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as Company[];
        if (Array.isArray(parsed) && parsed.length >= 10) return parsed;
      } catch {
        // Ignora cache inválido e usa os dados iniciais.
      }
    }
    return structuredClone(INITIAL_COMPANIES);
  }

  private safeStorageGet(key: string): string | null {
    try {
      return typeof localStorage === 'undefined' ? null : localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  private safeStorageSet(key: string, value: string): void {
    try {
      if (typeof localStorage !== 'undefined') localStorage.setItem(key, value);
    } catch {
      // O protótipo continua funcionando mesmo sem armazenamento local.
    }
  }
}
