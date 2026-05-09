import { Component, OnInit } from '@angular/core';
import { ChamadosService } from '../services/chamados.service';

@Component({
  selector: 'app-resumo',
  templateUrl: './resumo.page.html',
  styleUrls: ['./resumo.page.scss'],
  standalone: false,
})
export class ResumoPage implements OnInit {

  constructor(private chamadosService: ChamadosService) { }

  ngOnInit() { }

  /** Total de chamados */
  get totalChamados(): number {
    return this.chamadosService.listarChamados().length;
  }

  /** Contadores por status */
  get abertos(): number {
    return this.chamadosService.contarPorStatus('Aberto');
  }

  get emAtendimento(): number {
    return this.chamadosService.contarPorStatus('Em atendimento');
  }

  get concluidos(): number {
    return this.chamadosService.contarPorStatus('Concluído');
  }

  get cancelados(): number {
    return this.chamadosService.contarPorStatus('Cancelado');
  }

  /** Contadores por prioridade */
  get baixa(): number {
    return this.chamadosService.contarPorPrioridade('Baixa');
  }

  get media(): number {
    return this.chamadosService.contarPorPrioridade('Média');
  }

  get alta(): number {
    return this.chamadosService.contarPorPrioridade('Alta');
  }

  get urgente(): number {
    return this.chamadosService.contarPorPrioridade('Urgente');
  }

  /** Total de técnicos */
  get totalTecnicos(): number {
    return this.chamadosService.listarTecnicos().length;
  }

  get tecnicosAtivos(): number {
    return this.chamadosService.listarTecnicosAtivos().length;
  }
}
