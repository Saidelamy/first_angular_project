import {
  NgModule,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Nav } from './components/nav/nav';
import { Footer } from './components/footer/footer';
import { Products } from './components/products/products';
import { Hero } from './components/hero/hero';
import { SideMenu } from './components/side-menu/side-menu';

@NgModule({
  declarations: [App, Nav, Footer, Products, Hero, SideMenu],
  imports: [BrowserModule, AppRoutingModule],
  providers: [provideBrowserGlobalErrorListeners(), provideZonelessChangeDetection()],
  bootstrap: [App],
})
export class AppModule {}
