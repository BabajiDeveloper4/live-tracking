import { Component, inject, Output, EventEmitter, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/auth/services/auth.service';
import { userSignal } from '../../../core/auth/state/auth.state';
import { NotificationComponent } from '../notification/notification.component';
import { LogoutConfirmDialogComponent } from '../dialogs/logout-confirm/logout-confirm.component';
import { SnackbarService } from '../../../core/services/snackbar.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    CommonModule, MatToolbarModule, MatButtonModule, MatIconModule, NotificationComponent
  ],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {

  @Output() toggleSidebar = new EventEmitter<void>();

  private auth = inject(AuthService);
  private router = inject(Router);
  private dialog = inject(MatDialog);
  private snackbar = inject(SnackbarService);
  username = computed(() => userSignal()?.username ?? 'User');

  onToggleSidebar() {
    this.toggleSidebar.emit();
  }

  logout() {
    const ref = this.dialog.open(LogoutConfirmDialogComponent, {
      width: '350px',
      disableClose: true
    });
    ref.afterClosed().subscribe((result: boolean) => {
      console.log('Logout dialog result:', result);
      if (result === true) {
        this.auth.logout();
        this.snackbar.success('Logged out successfully');
        this.router.navigate(['/auth/login']);
      }
    });
  }
}
