import { Component, Input } from '@angular/core';
import { IconComponent } from '../shared-icon.component';

@Component({
  standalone: true,
  selector: 'app-open-registration-section',
  imports: [IconComponent],
  template: `<div class="open-registration-section"><span class="round-icon"><app-icon name="info"/></span><div><h2>{{ title }}</h2><p>{{ description }}</p><small><strong>Tela antiga relacionada:</strong> {{ oldScreen }}</small></div></div>`
})
export class OpenRegistrationSectionComponent {
  @Input() title = '';
  @Input() oldScreen = '';
  @Input() description = '';
}
