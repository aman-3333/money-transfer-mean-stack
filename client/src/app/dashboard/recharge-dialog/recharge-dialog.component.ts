import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-recharge-dialog',
    standalone: true,
    imports: [
        CommonModule,
        MatDialogModule,
        MatButtonModule,
        MatFormFieldModule,
        MatInputModule,
        MatIconModule,
        FormsModule
    ],
    templateUrl: './recharge-dialog.html',
    styles: [`
    .full-width {
      width: 100%;
    }
  `]
})
export class RechargeDialogComponent {
    amount: number | null = null;

    constructor(public dialogRef: MatDialogRef<RechargeDialogComponent>) { }

    onCancel(): void {
        this.dialogRef.close();
    }

    onRecharge(): void {
        this.dialogRef.close(this.amount);
    }
}
