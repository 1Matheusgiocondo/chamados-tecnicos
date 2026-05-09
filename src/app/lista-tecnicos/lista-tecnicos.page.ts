import { Component, OnInit } from '@angular/core';
import { AlertController, ToastController } from '@ionic/angular';
import { ChamadosService } from '../services/chamados.service';

@Component({
  selector: 'app-lista-tecnicos',
  templateUrl: './lista-tecnicos.page.html',
  styleUrls: ['./lista-tecnicos.page.scss'],
  standalone: false,
})
export class ListaTecnicosPage implements OnInit {

  constructor(
    private chamadosService: ChamadosService,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController
  ) { }

  ngOnInit() { }

  /** Retorna a lista de técnicos do service */
  get tecnicos() {
    return this.chamadosService.listarTecnicos();
  }

  /** Exclui um técnico com confirmação */
  async excluir(id: number) {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar Exclusão',
      message: 'Deseja realmente excluir este técnico?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Excluir',
          handler: async () => {
            this.chamadosService.excluirTecnico(id);
            const toast = await this.toastCtrl.create({
              message: 'Técnico excluído com sucesso!',
              duration: 2000,
              color: 'danger',
              position: 'top'
            });
            await toast.present();
          }
        }
      ]
    });
    await alert.present();
  }

  /** Retorna a cor do badge baseado na situação */
  getCorSituacao(situacao: string): string {
    return situacao === 'Ativo' ? 'success' : 'medium';
  }
}
