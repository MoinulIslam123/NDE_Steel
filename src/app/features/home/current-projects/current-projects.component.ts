import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  computed,
  signal,
} from '@angular/core';

interface Project {
  title: string;
  text: string;
  image: string;
}

interface Category {
  id: string;
  label: string;
  projects: Project[];
}

@Component({
  selector: 'app-current-projects',
  standalone: true,
  templateUrl: './current-projects.component.html',
  styleUrl: './current-projects.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CurrentProjectsComponent {
  readonly activeId = signal('industrial');
  readonly preview = signal<Project | null>(null);

  readonly categories: Category[] = [
    {
      id: 'industrial',
      label: 'Industrial Structures',
      projects: [
        {
          title: 'Pre-Engineered Building Guest House, Runner Automobile',
          text: 'Design, Fabrication & Erection of Pre-Engineered Building, Guest House of Runner Automobiles Ltd. at Bhaluka, Mymensingh.',
          image: 'assets/img/Runner-Logo.png',
        },
        {
          title:
            'Pre-Engineered Factory Building, Jobaida Karim Jute Mills Ltd.',
          text: 'Fabrication, supply & erection of pre-engineered Factory Building 01 of Jobaida Karim Jute Mills Ltd. at Faridpur Sadar, Faridpur.',
          image: 'assets/img/Karim-Group-Logo.png',
        },
        {
          title:
            'Warehouse Building, Office Building & Loading Bay of Index Construction Ltd.',
          text: 'Design, Fabrication, Supply and Erection of Warehouse Building, Office Building & Loading Bay of Index Construction Ltd. at Dinajpur',
          image: 'assets/img/index-construction-logo-200x200.png',
        },
        {
          title: 'Workshop Building of Chimney Consultants & Construction',
          text: 'Fabrication, Supply and Erection of Workshop building of Chimney Consultants & Construction (Bangladesh) Pvt. Ltd. at Chattogram.',
          image: 'assets/img/chimney-200x200.png',
        },
        {
          title: 'Factory Building for Matin Spinning Mills Ltd.',
          text: 'Supply, fabrication and erection of Factory Building for DBL Group(Matin Spinning Mills Ltd.) at Kashimpur, Gazipur.',
          image: 'assets/img/dbl-logo-200x200.png',
        },
        {
          title:
            'Pre-Fabricated Steel Structure (DB3) Factory Building of Dutch Bangla Pack',
          text: 'Supply, fabrication and erection of pre-fabricated steel structure(DB3) factory building of Dutch Bangla Pack Ltd. at Munshiganj.',
          image: 'assets/img/dutch-bangla-pack-logo.png',
        },
        {
          title: 'Dining Shed of Cosmopolitan Industries Pvt. Ltd.',
          text: 'Fabrication, Erection of Dining Shed (roof sheet replacement work over level-5) of Cosmopolitan Industries Pvt. Ltd. at Ashulia, Savar.',
          image: 'assets/img/chimney-200x200.png',
        },
        {
          title: 'BBT Bridge for Fiber at Home',
          text: 'Supply, Fabrication & Erection of BBT Bridge for Fiber@Home Ltd. (Felicity IDC) at Bangabandhu Hi-Tech City, Kaliakoir, Gazipur.',
          image: 'assets/img/Felicity-IDC-Logo-300x126.png',
        },
        {
          title:
            'Dormitory Building at New Central Workshop for NDE Ready Mix Concrete',
          text: 'Supply, Fabrication & Erection of Dormitory Building at New Central Workshop for NDE Ready Mix Concrete Ltd. at Bhulta, Rupganj, Narayanganj.',
          image: 'assets/img/RMC-Logo-300x300-200x200.png',
        },
        {
          title: 'Steel Structure for United Sulpho-Chemicals Ltd.',
          text: 'Supply, fabrication and erection of Steel Structure for United Sulpho-Chemicals Ltd. at Ashulia, Savar, Dhaka.',
          image: 'assets/img/United-logo-300x200.png',
        },
        {
          title: 'Factory Building for JK Group (Tanima Knit Composite Ltd.)',
          text: 'Design, Fabrication, Supply & Erection of Factory Building for JK Group (Tanima Knit Composite Ltd.) at Savar, Dhaka.',
          image: 'assets/img/jk-group-logo-200x190.jpg',
        },
        {
          title: 'Five storied Steel Building of Union Group.',
          text: 'Supply, and Installation of Pre fabrication steel structure and accessories for 05 storied steel building of Vibrant Smart Technologies Ltd. at Bangabandhu Hi-Tech Park, Chandra, Gazipur.',
          image: 'assets/img/UG-Logo-200x200.png',
        },
      ],
    },
    {
      id: 'non-industrial',
      label: 'Non-Industrial Structures',
      projects: [
        {
          title: 'Hanger for Fighter Aircraft, Cox’s Bazar',
          text: 'Hanger for Fighter Aircraft, Transport Aircraft, RCC Raised Platform with Ramp for Fighter Aircraft and 3 Storied Office Building including ancillary works.',
          image: 'assets/img/esm-logo.png',
        },
        {
          title: 'Model Shed (Steel Structure) at River Research Institute.',
          text: 'Supply, Fabrication & Construction of Model Shed (Steel Structure) at River Research Institute, Faridpur.',
          image: 'assets/img/RRI-Logo.png',
        },
        {
          title: 'Crime Control Monitoring Project',
          text: 'Supply, Fabrication and Erection of Crime Control Monitoring Project of NDE Ltd. at Police Headquarter, Fullbaria, Dhaka.',
          image: 'assets/img/BD-Police-Logo-200x200.jpg',
        },
        {
          title: 'Steel Bridge No#10 (Shyampur) & Bridge No#5 (Fatullah)',
          text: 'Fabrication, Supply & Erection of Steel Bridge no#10 (Shyampur) & Bridge no#05 (Fatullah) for Dhaka-Narayanganj Railway Project of PowerChina Construction Corporation of China Ltd.',
          image: 'assets/img/PowerChinaCorp-Logo.jpg',
        },
        {
          title: 'Banquet Hall and Retail Canopy for IPCO Hotels Ltd.',
          text: 'Supply and erection of Banquet Hall and Retail Canopy for IPCO Hotels Ltd. & IPCO Developments (Bangladesh) Ltd. at Airport, Dhaka.',
          image: 'assets/img/IPCO-Logo-200x200.png',
        },
        {
          title: 'Steel Building for Lavender super Shop',
          text: 'Supply of Material, Fabrication & Erection of Steel Building for Lavender at Gulshan Avenue, Dhaka.',
          image: 'assets/img/Elegent-Group.jpg',
        },
        {
          title: 'Gate at Entry point of Mirsarai Economic Zone',
          text: 'Construction of Gate at Entry point of Mirsarai Economic Zone ( Bangabandhu Shaikh Mujib Shilponagar), Chattogram.',
          image: 'assets/img/BEZA-Logo-200x200.png',
        },
        {
          title: 'Supply and Fitting of Lift and Lift Core',
          text: 'Supply of 02 nos new lift core and fitting of 02 nos 630 kg powered passenger lift for 20 storied Judge Building of Supreme Court Honorable Judge at Kakarail, Dhaka.',
          image: 'assets/img/Lift-Core-200x200.jpg',
        },
      ],
    },
    {
      id: 'power-plant',
      label: 'Power Plant',
      projects: [
        {
          title: 'Engine Hall & Stack Tower of United Payra Power Ltd.',
          text: 'Fabrication, Supply and Erection of of Engine Hall & Stack Tower of United Payra Power Ltd. at Khalshakhali, Patuakhali.',
          image: 'assets/img/United-Group-Logo-100x100.png',
        },
        {
          title: 'Fire Water Pump House at Hosaf Power Ltd.',
          text: 'Fabrication, Supply and Erection of PEB work of Fire Water Pump House related to setting up of 113 MW HFO Based IPP Power Plant at Chowmuhuni, Noakhali.',
          image: 'assets/img/Hosaf-Power-Limited.png',
        },
        {
          title: 'FTP Grid Extention at Hosaf Power Ltd.',
          text: 'Fabrication, Supply and Erection of PEB work of FTP Grid Extension related to setting up of 113 MW HFO Based IPP Power Plant at Chowmuhuni, Noakhali.',
          image: 'assets/img/Hosaf-Power-Limited.png',
        },
        {
          title: 'Warehouse Building for Shandong Tiejun Electric Power Ltd.',
          text: 'Structural Steel Design, Supply, Fabrication & Erection of Warehouse Building for Shandong Tiejun Electric Power Ltd. at Banshkhali, Chottogram.',
          image: 'assets/img/shandong-tiejun-logo-200x200.jpg',
        },
        {
          title:
            'Central Office Building for Shandong Tiejun Electric Power Ltd.',
          text: 'Structural Steel Design, Supply, Fabrication & Erection of Central Office Building for Shandong Tiejun Electric Power Ltd. at Banshkhali, Chottogram.',
          image: 'assets/img/shandong-tiejun-logo-200x200.jpg',
        },
        {
          title:
            'United Jamalpur Power Plant Stack Tower, Radiator & Turbine Hall',
          text: 'Structural Steel Design, Supply, Fabrication & Erection of Stack Tower, Radiator and Turbine Building for United Jamalpur Power Plant.',
          image: 'assets/img/UPL-2-200x200.jpg',
        },
      ],
    },
    {
      id: 'bridges',
      label: 'Bridges & Flyovers',
      projects: [
        {
          title: 'Steel Girder Bridge under Max Group',
          text: 'Structural Steel Design, Supply, Fabrication & Erection of 3 Nos. Railway Bridges of Bangladesh Railway',
          image: 'assets/img/Max-1-200x200.jpg',
        },
        {
          title: 'Steel Girder Bridge under Toma Group',
          text: 'Structural Steel Design, Supply, Fabrication & Erection of Steel Girder for 6 Nos. Bridges at Akhaura Laksam Double Line Project',
          image: 'assets/img/Railway-Steel-200x200.jpg',
        },
        {
          title:
            'Railway Bridge (231,232,243) of Akhaura Laksam Double Line Project',
          text: 'Supply Fabrication, Painting and Transportation of Steel Girder Assembly for Bridge No. 231, 232, 243 at Akhaura Laksam Double line Project',
          image: 'assets/img/BD-Railway.png',
        },
      ],
    },
  ];

  readonly active = computed(
    () =>
      this.categories.find((c) => c.id === this.activeId()) ??
      this.categories[0],
  );

  select(id: string): void {
    this.activeId.set(id);
  }

  openPreview(p: Project): void {
    this.preview.set(p);
  }

  @HostListener('document:keydown.escape')
  closePreview(): void {
    this.preview.set(null);
  }
}
