import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

interface Member {
  name: string;
  role: string;
  photo: string;
}

interface Group {
  title?: string;
  members: Member[];
}

interface Tab {
  id: 'board' | 'executive';
  label: string;
  groups: Group[];
}

@Component({
  selector: 'app-management-team',
  standalone: true,
  templateUrl: './management-team.component.html',
  styleUrl: './management-team.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ManagementTeamComponent {
  readonly activeTab = signal<Tab['id']>('board');

  readonly tabs: Tab[] = [
    {
      id: 'board',
      label: 'Board Of Directors',
      groups: [
        {
          members: [
            {
              name: 'Mustafizur Rahman',
              role: 'Chairman',
              photo: 'assets/img/MD1.jpg',
            },
          ],
        },
        {
          members: [
            {
              name: 'Imran Mustafiz',
              role: 'Managing Director',
              photo: 'assets/img/md2.jpg',
            },
            {
              name: 'Rizwan Mustafiz',
              role: 'Vice Chairman',
              photo: 'assets/img/md3.jpg',
            },
            {
              name: 'Raihan Mustafiz',
              role: 'Director',
              photo: 'assets/img/md4.png',
            },
          ],
        },
      ],
    },
    {
      id: 'executive',
      label: 'Executive Officers',
      groups: [
        {
          title: 'Executive Directors',
          members: [
            {
              name: 'Engr. Mohammad Mosharraf Hossain',
              role: 'Chief Executive Officer (NDESSL)',
              photo: 'assets/img/Executive Directors.jpg',
            },
          ],
        },
        {
          title: 'Senior General Managers',
          members: [
            {
              name: 'Rodrigo Canoy Sialana',
              role: 'Sr. General Manager (Production, Factory)',
              photo: 'assets/img/Sr. General Manager (Production, Factory).jpg',
            },
            {
              name: 'Md. Ibrahim Hossain',
              role: 'Sr. General Manager (Operations)',
              photo: 'assets/img/General Managers.png',
            },
          ],
        },
        {
          title: 'General Managers',
          members: [
            {
              name: 'Md. Selim Reja Rana',
              role: 'General Manager (Project Management & Implementation)',
              photo: 'assets/img/ndsslgm.png',
            },
            {
              name: 'Md. Rahajul Haque',
              role: 'General Manager (Sales & Business Development)',
              photo: 'assets/img/General Managers.png',
            },
          ],
        },
      ],
    },
  ];

  select(id: Tab['id']): void {
    this.activeTab.set(id);
  }
}
