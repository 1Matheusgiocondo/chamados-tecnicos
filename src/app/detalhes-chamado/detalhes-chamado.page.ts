import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ChamadosService } from '../services/chamados.service';

@Component({
  selector: 'app-detalhes-chamado',
  templateUrl: './detalhes-chamado.page.html',
  styleUrls: ['./detalhes-chamado.page.scss'],
  standalone: false,
})
export class DetalhesChamadoPage implements OnInit {

  chamado: any = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private chamadosService: ChamadosService
  ) { }

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.chamado = this.chamadosService.buscarChamado(id);
  }

  /** Navega para a tela de atualização de status */
  atualizarStatus() {
    if (this.chamado) {
      this.router.navigate(['/atualizar-status', this.chamado.id]);
    }
  }

  /** Retorna a cor do badge baseado na prioridade */
  getCorPrioridade(prioridade: string): string {
    switch (prioridade) {
      case 'Urgente': return 'danger';
      case 'Alta': return 'warning';
      case 'Média': return 'primary';
      case 'Baixa': return 'success';
      default: return 'medium';
    }
  }

  /** Retorna a cor do badge baseado no status */
  getCorStatus(status: string): string {
    switch (status) {
      case 'Aberto': return 'primary';
      case 'Em atendimento': return 'warning';
      case 'Concluído': return 'success';
      case 'Cancelado': return 'danger';
      default: return 'medium';
    }
  }
}
