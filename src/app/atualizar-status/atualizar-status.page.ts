import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertController, ToastController } from '@ionic/angular';
import { ChamadosService } from '../services/chamados.service';

@Component({
  selector: 'app-atualizar-status',
  templateUrl: './atualizar-status.page.html',
  styleUrls: ['./atualizar-status.page.scss'],
  standalone: false,
})
export class AtualizarStatusPage implements OnInit {

  chamado: any = null;
  novoStatus: string = '';
  observacao: string = '';

  statusList: string[] = ['Aberto', 'Em atendimento', 'Concluído', 'Cancelado'];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private chamadosService: ChamadosService,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController
  ) { }

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.chamado = this.chamadosService.buscarChamado(id);
    if (this.chamado) {
      this.novoStatus = this.chamado.status;
      this.observacao = this.chamado.observacao || '';
    }
  }

  /** Salva a atualização do status */
  async salvar() {
    if (!this.novoStatus) {
      const alert = await this.alertCtrl.create({
        header: 'Erro',
        message: 'Selecione um status!',
        buttons: ['OK']
      });
      await alert.present();
      return;
    }

    this.chamadosService.atualizarStatus(this.chamado.id, this.novoStatus, this.observacao);

    const toast = await this.toastCtrl.create({
      message: 'Status atualizado com sucesso!',
      duration: 2000,
      color: 'success',
      position: 'top'
    });
    await toast.present();

    this.router.navigate(['/detalhes-chamado', this.chamado.id]);
  }
}
