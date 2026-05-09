import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ChamadosService {

  // Arrays para armazenar os dados em memória
  chamados: any[] = [];
  tecnicos: any[] = [];

  constructor() { }

  // ==========================================
  // Métodos para Chamados
  // ==========================================

  /** Adiciona um novo chamado ao array */
  adicionarChamado(chamado: any) {
    chamado.id = this.chamados.length > 0
      ? Math.max(...this.chamados.map(c => c.id)) + 1
      : 1;
    this.chamados.push(chamado);
  }

  /** Retorna a lista de todos os chamados */
  listarChamados() {
    return this.chamados;
  }

  /** Busca um chamado pelo ID */
  buscarChamado(id: number) {
    return this.chamados.find(c => c.id === id);
  }

  /** Exclui um chamado pelo ID */
  excluirChamado(id: number) {
    this.chamados = this.chamados.filter(c => c.id !== id);
  }

  /** Atualiza o status e observação de um chamado */
  atualizarStatus(id: number, status: string, observacao: string) {
    const chamado = this.chamados.find(c => c.id === id);
    if (chamado) {
      chamado.status = status;
      chamado.observacao = observacao;
    }
  }

  // ==========================================
  // Métodos para Técnicos
  // ==========================================

  /** Adiciona um novo técnico ao array */
  adicionarTecnico(tecnico: any) {
    tecnico.id = this.tecnicos.length > 0
      ? Math.max(...this.tecnicos.map(t => t.id)) + 1
      : 1;
    this.tecnicos.push(tecnico);
  }

  /** Retorna a lista de todos os técnicos */
  listarTecnicos() {
    return this.tecnicos;
  }

  /** Retorna apenas técnicos ativos */
  listarTecnicosAtivos() {
    return this.tecnicos.filter(t => t.situacao === 'Ativo');
  }

  /** Exclui um técnico pelo ID */
  excluirTecnico(id: number) {
    this.tecnicos = this.tecnicos.filter(t => t.id !== id);
  }

  // ==========================================
  // Métodos para Resumo
  // ==========================================

  /** Conta chamados por status */
  contarPorStatus(status: string): number {
    return this.chamados.filter(c => c.status === status).length;
  }

  /** Conta chamados por prioridade */
  contarPorPrioridade(prioridade: string): number {
    return this.chamados.filter(c => c.prioridade === prioridade).length;
  }
}
