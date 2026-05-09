import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, ToastController } from '@ionic/angular';
import { ChamadosService } from '../services/chamados.service';

@Component({
  selector: 'app-cadastro-chamado',
  templateUrl: './cadastro-chamado.page.html',
  styleUrls: ['./cadastro-chamado.page.scss'],
  standalone: false,
})
export class CadastroChamadoPage implements OnInit {

  // Campos do formulário
  solicitante: string = '';
  setor: string = '';
  titulo: string = '';
  descricao: string = '';
  prioridade: string = '';
  dataAbertura: string = '';
  tecnico: string = '';
  status: string = 'Aberto';

  // Opções de prioridade e status
  prioridades: string[] = ['Baixa', 'Média', 'Alta', 'Urgente'];
  statusList: string[] = ['Aberto', 'Em atendimento', 'Concluído', 'Cancelado'];

  constructor(
    private chamadosService: ChamadosService,
    private router: Router,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController
  ) { }

  ngOnInit() {
    // Define a data de abertura como a data atual
    this.dataAbertura = new Date().toISOString().split('T')[0];
  }

  /** Retorna lista de técnicos ativos do service */
  get tecnicosAtivos() {
    return this.chamadosService.listarTecnicosAtivos();
  }

  /** Salva o chamado após validação */
  async salvar() {
    // Validações obrigatórias
    if (!this.solicitante.trim()) {
      this.mostrarErro('O campo Solicitante é obrigatório!');
      return;
    }
    if (!this.titulo.trim()) {
      this.mostrarErro('O campo Título é obrigatório!');
      return;
    }
    if (!this.descricao.trim()) {
      this.mostrarErro('O campo Descrição é obrigatório!');
      return;
    }
    if (!this.prioridade) {
      this.mostrarErro('O campo Prioridade é obrigatório!');
      return;
    }
    if (!this.tecnico) {
      this.mostrarErro('O campo Técnico é obrigatório!');
      return;
    }

    // Cria objeto do chamado
    const chamado = {
      id: 0,
      solicitante: this.solicitante,
      setor: this.setor,
      titulo: this.titulo,
      descricao: this.descricao,
      prioridade: this.prioridade,
      dataAbertura: this.dataAbertura,
      tecnico: this.tecnico,
      status: this.status,
      observacao: ''
    };

    // Adiciona ao service
    this.chamadosService.adicionarChamado(chamado);

    // Toast de sucesso
    const toast = await this.toastCtrl.create({
      message: 'Chamado cadastrado com sucesso!',
      duration: 2000,
      color: 'success',
      position: 'top'
    });
    await toast.present();

    // Limpa os campos e volta ao menu
    this.limparCampos();
    this.router.navigate(['/menu']);
  }

  /** Exibe alerta de erro */
  async mostrarErro(mensagem: string) {
    const alert = await this.alertCtrl.create({
      header: 'Erro de Validação',
      message: mensagem,
      buttons: ['OK']
    });
    await alert.present();
  }

  /** Limpa todos os campos do formulário */
  limparCampos() {
    this.solicitante = '';
    this.setor = '';
    this.titulo = '';
    this.descricao = '';
    this.prioridade = '';
    this.dataAbertura = new Date().toISOString().split('T')[0];
    this.tecnico = '';
    this.status = 'Aberto';
  }
}
