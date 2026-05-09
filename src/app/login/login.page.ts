import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false,
})
export class LoginPage implements OnInit {

  usuario: string = '';
  senha: string = '';

  constructor(
    private router: Router,
    private alertCtrl: AlertController
  ) { }

  ngOnInit() { }

  /** Realiza o login validando os campos obrigatórios */
  async login() {
    // Validação: ambos os campos devem estar preenchidos
    if (!this.usuario.trim() || !this.senha.trim()) {
      const alert = await this.alertCtrl.create({
        header: 'Erro',
        message: 'Usuário e senha são obrigatórios!',
        buttons: ['OK']
      });
      await alert.present();
      return;
    }

    // Login aprovado - navega para o menu principal
    this.router.navigate(['/menu']);
    // Limpa os campos
    this.usuario = '';
    this.senha = '';
  }
}
