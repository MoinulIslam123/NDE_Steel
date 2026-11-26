import { Component } from '@angular/core';
import { BannerComponent } from '../banner/banner.component';
import { CommonModule } from '@angular/common';
import { FooterComponent } from '../footer/footer.component';
import { WhyNdeComponent } from '../why-nde/why-nde.component';
import { FaqComponent } from '../faq/faq.component';
import { GtComponent } from '../gt/gt.component';
import { WhyChooseComponent } from '../why-choose/why-choose.component';
import { ContactComponent } from '../contact/contact.component';
import { ClientsComponent } from '../clients/clients.component';
import { FactoryViewComponent } from '../factory-view/factory-view.component';
import { ProductPortfolioComponent } from '../product-portfolio/product-portfolio.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    BannerComponent,
    FooterComponent,
    WhyNdeComponent,
    WhyChooseComponent,
    ContactComponent,
    ClientsComponent,
    GtComponent,
    FactoryViewComponent,
    ProductPortfolioComponent
],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'], // ✅ MUST be plural
})
export class HomeComponent {}
