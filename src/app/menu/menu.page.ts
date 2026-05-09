import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.page.html',
  styleUrls: ['./menu.page.scss'],
  standalone: false,
})
export class MenuPage implements OnInit {

  // Opções de navegação do menu principal
  opcoes = [
    { titulo: 'Cadastrar Chamado', icone: 'add-circle-outline', rota: '/cadastro-chamado', cor: 'primary' },
    { titulo: 'Lista de Chamados', icone: 'list-outline', rota: '/lista-chamados', cor: 'secondary' },
    { titulo: 'Cadastrar Técnico', icone: 'person-add-outline', rota: '/cadastro-tecnico', cor: 'tertiary' },
    { titulo: 'Lista de Técnicos', icone: 'people-outline', rota: '/lista-tecnicos', cor: 'success' },
    { titulo: 'Resumo', icone: 'bar-chart-outline', rota: '/resumo', cor: 'warning' },
    { titulo: 'Sobre', icone: 'information-circle-outline', rota: '/sobre', cor: 'medium' },
  ];

  constructor(
    private router: Router,
    private alertCtrl: AlertController
  ) { }

  ngOnInit() { }

  /** Navega para a rota selecionada */
  navegar(rota: string) {
    this.router.navigate([rota]);
  }

  /** Realiza o logout do sistema */
  async sair() {
    const alert = await this.alertCtrl.create({
      header: 'Sair',
      message: 'Deseja realmente sair do sistema?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Sair',
          handler: () => {
            this.router.navigate(['/login']);
          }
        }
      ]
    });
    await alert.present();
  }
}
