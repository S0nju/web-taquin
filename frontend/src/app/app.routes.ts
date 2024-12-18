import { Routes } from '@angular/router';
import { GameComponent } from './components/game/game.component';
import { MenuComponent } from './components/menu/menu.component';
import { TopComponent } from './test/top/top.component';

export const routes: Routes = [
    {
        path: 'game',
        component: GameComponent,
        title: 'Jeu'
    },
    {
        path: '', pathMatch: 'full',
        redirectTo: 'menu'
    },
    {
        path: 'menu',
        component: MenuComponent,
        title: 'Menu'
    },
    {
        path: 'test',
        component: TopComponent
    }
];