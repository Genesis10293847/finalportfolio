import { Routes } from '@angular/router';
import { Prelims } from './prelims/prelims';
import { Midterms } from './midterms/midterms';
import { Finals } from './finals/finals';

export const routes: Routes = [
	{ path: '', redirectTo: 'prelims', pathMatch: 'full' },
	{ path: 'prelims', component: Prelims },
	{ path: 'midterms', component: Midterms },
	{ path: 'finals', component: Finals },
];
