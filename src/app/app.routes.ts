import { Routes } from '@angular/router';
import { Autenticar } from './pages/autenticar/autenticar';
import { CriarConta } from './pages/criar-conta/criar-conta';
import { Dashboard } from './pages/dashboard/dashboard';

export const routes: Routes = [
    {
        path: 'autenticar', //rota para a pagina de autenticar
        component: Autenticar //classe do compenente
    },
    {
        path: 'criar-conta', 
        component: CriarConta
    },
    {
        path: 'dashboard', 
        component: Dashboard
    },
    { //pagina que é exibida quando o angular é executado a página
        path:'',pathMatch: 'full', redirectTo:'/autenticar'
    }
];
