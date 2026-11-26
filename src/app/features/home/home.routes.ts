import { Routes } from '@angular/router';

export const HOME_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'about-us',
    loadComponent: () =>
      import('./about-us/about-us.component').then((m) => m.AboutUsComponent),
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./contact/contact.component').then((m) => m.ContactComponent),
  },
  {
    path: 'why-choose-us',
    loadComponent: () =>
      import('./why-choose/why-choose.component').then(
        (m) => m.WhyChooseComponent,
      ),
  },

  {
    path: 'services',
    loadComponent: () =>
      import('./service/service.component').then((m) => m.ServiceComponent),
  },
  {
    path: 'gt',
    loadComponent: () => import('./gt/gt.component').then((m) => m.GtComponent),
  },
  {
    path: 'about-nde',
    loadComponent: () =>
      import('./about-nde/about-nde.component').then(
        (m) => m.AboutNdeComponent,
      ),
  },
  {
    path: 'product-portfolio',
    loadComponent: () =>
      import('./product-portfolio/product-portfolio.component').then(
        (m) => m.ProductPortfolioComponent,
      ),
  },
  {
    path: 'achievement',
    loadComponent: () =>
      import('./achievement/achievement.component').then(
        (m) => m.AchievementComponent,
      ),
  },
  {
    path: 'management-team',
    loadComponent: () =>
      import('./management-team/management-team.component').then(
        (m) => m.ManagementTeamComponent,
      ),
  },
  {
    path: 'why-peb',
    loadComponent: () =>
      import('./why-peb/why-peb.component').then((m) => m.WhyPebComponent),
  },
  {
    path: 'code-of-conduct',
    loadComponent: () =>
      import('./code-of-conduct/code-of-conduct.component').then(
        (m) => m.CodeOfConductComponent,
      ),
  },
  {
    path: 'completed-projects',
    loadComponent: () =>
      import('./completed-projects/completed-projects.component').then(
        (m) => m.CompletedProjectsComponent,
      ),
  },
  {
    path: 'current-projects',
    loadComponent: () =>
      import('./current-projects/current-projects.component').then(
        (m) => m.CurrentProjectsComponent,
      ),
  },
  {
    path: 'design-detailing',
    loadComponent: () =>
      import('./design-detailing/design-detailing.component').then(
        (m) => m.DesignDetailingComponent,
      ),
  },
  {
    path: 'fabrication',
    loadComponent: () =>
      import('./fabrication/fabrication.component').then(
        (m) => m.FabricationComponent,
      ),
  },
  {
    path: 'supply-erection',
    loadComponent: () =>
      import('./supply-erection/supply-erection.component').then(
        (m) => m.SupplyErectionComponent,
      ),
  },
  {
    path: 'surface-preparation',
    loadComponent: () =>
      import('./surface-preparation/surface-preparation.component').then(
        (m) => m.SurfacePreparationComponent,
      ),
  },
  {
    path: 'protective-coating',
    loadComponent: () =>
      import('./protective-coating/protective-coating.component').then(
        (m) => m.ProtectiveCoatingComponent,
      ),
  },
  {
    path: 'equipments',
    loadComponent: () =>
      import('./equipments/equipments.component').then(
        (m) => m.EquipmentsComponent,
      ),
  },
  {
    path: 'auxiliary-equipment',
    loadComponent: () =>
      import('./auxiliary-equipment/auxiliary-equipment.component').then(
        (m) => m.AuxiliaryEquipmentComponent,
      ),
  },
  {
    path: 'cutting-section',
    loadComponent: () =>
      import('./cutting-section/cutting-section.component').then(
        (m) => m.CuttingSectionComponent,
      ),
  },
  {
    path: 'drilling-section',
    loadComponent: () =>
      import('./drilling-section/drilling-section.component').then(
        (m) => m.DrillingSectionComponent,
      ),
  },
  {
    path: 'material-handling',
    loadComponent: () =>
      import('./material-handling/material-handling.component').then(
        (m) => m.MaterialHandlingComponent,
      ),
  },
  {
    path: 'painting-section',
    loadComponent: () =>
      import('./painting-section/painting-section.component').then(
        (m) => m.PaintingSectionComponent,
      ),
  },
  {
    path: 'shot-blasting-section',
    loadComponent: () =>
      import('./shot-blasting-section/shot-blasting-section.component').then(
        (m) => m.ShotBlastingSectionComponent,
      ),
  },
  {
    path: 'factory-capacity',
    loadComponent: () =>
      import('./factory-capacity/factory-capacity.component').then(
        (m) => m.FactoryCapacityComponent,
      ),
  },
  {
    path: 'quality-assurance',
    loadComponent: () =>
      import('./quality-assurance/quality-assurance.component').then(
        (m) => m.QualityAssuranceComponent,
      ),
  },
  {
    path: 'accessories-sundries',
    loadComponent: () =>
      import('./accessories-sundries/accessories-sundries.component').then(
        (m) => m.AccessoriesSundriesComponent,
      ),
  },
  {
    path: 'pre-engineered',
    loadComponent: () =>
      import('./pre-engineered/pre-engineered.component').then(
        (m) => m.PreEngineeredComponent,
      ),
  },
  {
    path: 'roofing-wall',
    loadComponent: () =>
      import('./roofing-wall/roofing-wall.component').then(
        (m) => m.RoofingWallComponent,
      ),
  },
  {
    path: 'standard-framing',
    loadComponent: () =>
      import('./standard-framing/standard-framing.component').then(
        (m) => m.StandardFramingComponent,
      ),
  },
  {
    path: 'structural-subsystem',
    loadComponent: () =>
      import('./structural-subsystem/structural-subsystem.component').then(
        (m) => m.StructuralSubsystemComponent,
      ),
  },
];
