import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../services/user.service';
import { AuthService } from '../services/auth.service';
import { TransactionService } from '../services/transaction.service';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { RechargeDialogComponent } from './recharge-dialog/recharge-dialog.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    RouterModule
  ],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {
  user: any;

  constructor(
    private userService: UserService,
    private authService: AuthService,
    private dialog: MatDialog,
    private transactionService: TransactionService,
    private snackBar: MatSnackBar
  ) { }

  ngOnInit() {
    this.userService.getProfile().subscribe({
      next: (res: any) => {
        this.user = res;
      },
      error: (err: any) => console.error(err)
    });
  }

  logout() {
    this.authService.logout().subscribe(() => {
      window.location.href = '';
    });
  }

  openRechargeDialog() {
    const dialogRef = this.dialog.open(RechargeDialogComponent, {
      width: '300px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.transactionService.recharge({ amount: result }).subscribe({
          next: (res: any) => {
            this.snackBar.open('Recharge Successful!', 'Close', { duration: 3000 });
            // Update balance
            this.user.balance = res.balance;
          },
          error: (err: any) => {
            this.snackBar.open(err.error.message || 'Recharge Failed', 'Close', { duration: 3000 });
          }
        });
      }
    });
  }
}
