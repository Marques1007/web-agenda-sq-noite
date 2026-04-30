import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-criar-conta',
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './criar-conta.html',
  styleUrl: './criar-conta.css',
})
export class CriarConta {

  //atributo para usar a biblioteca httpclient
  http = inject(HttpClient);

  // declarando o formulário
  formCriarConta = new FormGroup({
    nome: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required]),
    senha: new FormControl('', [Validators.required]),
    senhaConfirmacao: new FormControl('', [Validators.required]),

  });

  //funcao executada no submit do formulario
  criarConta() {
    //imprimindo os valores do formulario no console
    // console.log(this.formCriarConta.value);

    //fazendo uma requisicao POST para a API de craicao do usuario
    this.http.post('http://localhost:8082/api/usuario/criar',this.formCriarConta.value)
    .subscribe({
       next: (data) => { //capturando resposta de sucesso
          console.log(data); //exibindo a resposta do console para ver se gravou
          this.formCriarConta.reset();
       },
       error: (e) => { //capturando resposta de erro
           console.log(e.error);
       }
    });

  }

}
