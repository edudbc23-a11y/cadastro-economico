import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-icon',
  standalone: true,
  imports: [CommonModule],
  host: { class: 'ui-icon', '[attr.aria-hidden]': 'true' },
  template: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <ng-container [ngSwitch]="name">
        <ng-container *ngSwitchCase="'menu'"><path d="M4 6h16M4 12h16M4 18h16"/></ng-container>
        <ng-container *ngSwitchCase="'calendar'"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></ng-container>
        <ng-container *ngSwitchCase="'bell'"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></ng-container>
        <ng-container *ngSwitchCase="'user'"><circle cx="12" cy="7" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></ng-container>
        <ng-container *ngSwitchCase="'home'"><path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v10h14V10M9 20v-6h6v6"/></ng-container>
        <ng-container *ngSwitchCase="'search'"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></ng-container>
        <ng-container *ngSwitchCase="'document'"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v5h5M9 13h6M9 17h5"/></ng-container>
        <ng-container *ngSwitchCase="'file'"><path d="M5 2h10l4 4v16H5z"/><path d="M14 2v5h5"/></ng-container>
        <ng-container *ngSwitchCase="'building'"><path d="M4 21V8l8-5 8 5v13M8 10h1M8 14h1M8 18h1M12 10h1M12 14h1M12 18h1M16 10h1M16 14h1M16 18h1M2 21h20"/></ng-container>
        <ng-container *ngSwitchCase="'users'"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></ng-container>
        <ng-container *ngSwitchCase="'settings'"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06-2.83 2.83-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21h-4v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06-2.83-2.83.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3v-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06 2.83-2.83.06.06A1.65 1.65 0 0 0 8.92 4a1.65 1.65 0 0 0 1-1.51V2h4v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06 2.83 2.83-.06.06A1.65 1.65 0 0 0 19.4 9c.12.6.65 1 1.26 1H21v4h-.34c-.61 0-1.14.4-1.26 1Z"/></ng-container>
        <ng-container *ngSwitchCase="'chevron-down'"><path d="m6 9 6 6 6-6"/></ng-container>
        <ng-container *ngSwitchCase="'chevron-up'"><path d="m6 15 6-6 6 6"/></ng-container>
        <ng-container *ngSwitchCase="'chevron-right'"><path d="m9 18 6-6-6-6"/></ng-container>
        <ng-container *ngSwitchCase="'chevron-left'"><path d="m15 18-6-6 6-6"/></ng-container>
        <ng-container *ngSwitchCase="'info'"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></ng-container>
        <ng-container *ngSwitchCase="'list'"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></ng-container>
        <ng-container *ngSwitchCase="'grid'"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></ng-container>
        <ng-container *ngSwitchCase="'eye'"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/></ng-container>
        <ng-container *ngSwitchCase="'external'"><path d="M14 3h7v7M10 14 21 3"/><path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"/></ng-container>
        <ng-container *ngSwitchCase="'edit'"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/></ng-container>
        <ng-container *ngSwitchCase="'save'"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><path d="M17 21v-8H7v8M7 3v5h8"/></ng-container>
        <ng-container *ngSwitchCase="'trash'"><path d="M3 6h18M8 6V4h8v2M19 6l-1 15H6L5 6M10 11v6M14 11v6"/></ng-container>
        <ng-container *ngSwitchCase="'history'"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/></ng-container>
        <ng-container *ngSwitchCase="'check-circle'"><circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/></ng-container>
        <ng-container *ngSwitchCase="'alert'"><path d="M10.3 4.3 2.6 18a2 2 0 0 0 1.7 3h15.4a2 2 0 0 0 1.7-3L13.7 4.3a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/></ng-container>
        <ng-container *ngSwitchCase="'pin'"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></ng-container>
        <ng-container *ngSwitchCase="'link'"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></ng-container>
        <ng-container *ngSwitchCase="'flag'"><path d="M5 22V4M5 5h11l-2 4 2 4H5"/></ng-container>
        <ng-container *ngSwitchCase="'scale'"><path d="M12 3v18M5 7h14M5 7l-3 6h6L5 7ZM19 7l-3 6h6l-3-6ZM8 21h8"/></ng-container>
        <ng-container *ngSwitchCase="'briefcase'"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3M3 12h18M10 12v2h4v-2"/></ng-container>
        <ng-container *ngSwitchCase="'upload'"><path d="M12 3v12M7 8l5-5 5 5M5 21h14"/></ng-container>
        <ng-container *ngSwitchCase="'filter'"><path d="M4 5h16M7 12h10M10 19h4"/></ng-container>
        <ng-container *ngSwitchCase="'lock'"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/></ng-container>
        <ng-container *ngSwitchCase="'shield'"><path d="M12 3 5 6v5c0 5 3.2 8.3 7 10 3.8-1.7 7-5 7-10V6Z"/><path d="m9 12 2 2 4-4"/></ng-container>
        <ng-container *ngSwitchCase="'database'"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/></ng-container>
        <ng-container *ngSwitchCase="'folder'"><path d="M3 6h7l2 2h9v11H3z"/></ng-container>
        <ng-container *ngSwitchCase="'refresh'"><path d="M20 6v5h-5M4 18v-5h5"/><path d="M6.1 9A7 7 0 0 1 18 6l2 5M18 15a7 7 0 0 1-12 3l-2-5"/></ng-container>
        <ng-container *ngSwitchCase="'plus'"><path d="M12 5v14M5 12h14"/></ng-container>
        <ng-container *ngSwitchCase="'clipboard'"><path d="M9 5h6M9 3h6v4H9z"/><path d="M6 5H4v16h16V5h-2M8 12h8M8 16h8"/></ng-container>
        <ng-container *ngSwitchCase="'layers'"><path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 17l9 5 9-5"/></ng-container>
        <ng-container *ngSwitchDefault><circle cx="12" cy="12" r="9"/></ng-container>
      </ng-container>
    </svg>
  `
})
export class IconComponent {
  @Input() name = 'info';
}
