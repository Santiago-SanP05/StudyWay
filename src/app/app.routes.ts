import { Routes } from '@angular/router';
import { Home } from './features/dashboard/pages/home/home';
import { Chat } from './features/dashboard/pages/chat/chat'

export const routes: Routes = [
    {path:'', component:Home },
    {path:'Chat', component:Chat}

];
