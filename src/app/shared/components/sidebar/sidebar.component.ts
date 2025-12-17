import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SIDEBAR_MENU } from './sidebar.menu';
import { roleSignal } from '../../../core/auth/state/auth.selectors';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
  @Input() collapsed = false;
  @Output() toggle = new EventEmitter<void>();
  menu = SIDEBAR_MENU;
  openSection = signal<string | null>(null);
  role = roleSignal; 
  
  toggleSection(section: string) {
    this.openSection.set(
      this.openSection() === section ? null : section
    );
  }

  canShow(item: any): boolean {
    return !item.roles || item.roles.includes(this.role());
  }

  onToggleClick(): void {
    this.toggle.emit();
  }
}
