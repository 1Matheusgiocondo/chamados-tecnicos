import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, ToastController } from '@ionic/angular';
import { ChamadosService } from '../services/chamados.service';

@Component({
  selector: 'app-cadastro-tecnico',
  templateUrl: './cadastro-tecnico.page.html',
  styleUrls: ['./cadastro-tecnico.page.scss'],
  standalone: false,
})
export class CadastroTecnicoPage implements OnInit {

  // Campos do formulário
  nome: string = '';
  especialidade: string = '';
  contato: string = '';
  situacao: string = 'Ativo';

  // Opções de especialidade e situação
  especialidades: string[] = ['Hardware', 'Software', 'Rede', 'Impressora', 'Sistema interno', 'Outros'];
  situacoes: string[] = ['Ativo', 'Inativo'];

  constructor(
    private chamadosService: ChamadosService,
    private router: Router,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController
  ) { }

  ngOnInit() { }

  /** Salva o técnico após validação */
  async salvar() {
    // Validações obrigatórias
    if (!this.nome.trim()) {
      this.mostrarErro('O campo Nome é obrigatório!');
      return;
    }
    if (!this.especialidade) {
      this.mostrarErro('O campo Especialidade é obrigatório!');
      return;
    }
    if (!this.contato.trim()) {
      this.mostrarErro('O campo Contato é obrigatório!');
      return;
    }

    // Cria objeto do técnico
    const tecnico = {
      id: 0,
      nome: this.nome,
      especialidade: this.especialidade,
      contato: this.contato,
      situacao: this.situacao
    };

    // Adiciona ao service
    this.chamadosService.adicionarTecnico(tecnico);

    // Toast de sucesso
    const toast = await this.toastCtrl.create({
      message: 'Técnico cadastrado com sucesso!',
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
    this.nome = '';
    this.especialidade = '';
    this.contato = '';
    this.situacao = 'Ativo';
  }
}
