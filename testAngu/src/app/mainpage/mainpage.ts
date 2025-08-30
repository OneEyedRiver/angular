import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { StudentID } from '../models/student';
import { Customers } from '../models/student';
import { ApiService } from '../services/api.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-mainpage',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './mainpage.html',
  styleUrl: './mainpage.css'
})
export class Mainpage {
  
// students: StudentID[] = [
//   { sno: 1, name: 'John Doe', course: 'Computer Science' },
//   { sno: 2, name: 'Jane Smith', course: 'Information Technology' },
//   { sno: 3, name: 'Mark Lee', course: 'Engineering' },
//   { sno: 4, name: 'Maria Santos', course: 'Nursing' },
//   { sno: 5, name: 'Carlos Reyes', course: 'Accountancy' },
// ];


//-ts2
customers: Customers[] = [];

  isModalOpen = false;
  isEditMode: boolean = false; 
  isViewMode: boolean = false; 

  currentCustomer: Customers = { CustomerNo: '', Name: '', Contact: '' };
  newCustomer: Customers = {CustomerNo: '',Name: '',Contact: ''
  };


//-ts5
constructor(private api: ApiService){}

ngOnInit(): void {
    this.api.getCustomers().subscribe({
      next: (res: Customers[]) => {
        this.customers = res;
        console.log(res);
      },
      error: (err) => {
        console.error('Error fetching customers:', err);
      }
    });
  }
//ts7
addCustomer() {
  this.api.addCustomer(this.currentCustomer).subscribe({
    next: (res: Customers) => {
      this.customers.push(res);  
      this.closeModal();
    },
    error: (err) => {
      console.error('Error adding customer:', err);
    }
  });
}

updateCustomer(): void {
    this.api.updateCustomer(this.currentCustomer).subscribe({
      next: (res) => {
        const index = this.customers.findIndex(cus => cus.CustomerNo === this.currentCustomer.CustomerNo);
        this.customers[index] = res;  
        this.closeModal();  
      },
      error: (err) => {
        console.error('Error updating customer:', err);
      }
    });
  }

deleteSelected() {
    const selectedIds = this.customers
      .filter(cus => cus.selected)
      .map(cus => cus.CustomerNo)   
      .join(',');  

      console.log(selectedIds)

    if (selectedIds) {
      this.api.deleteCustomers(selectedIds).subscribe({
        next: () => {
          this.customers = this.customers.filter(cus => !cus.selected);
        },
        error: (err) => {
          console.error('Error deleting customers:', err);
        }
      });
    }
  }
  
openEditModal(customer: Customers): void {
    this.isEditMode = true;  
    this.isViewMode = false; 
    this.currentCustomer = { ...customer };  
    this.isModalOpen = true;  
  }

  openViewtModal(customer: Customers): void {
    this.isEditMode = true;  
    this.isViewMode = true; 
    this.currentCustomer = { ...customer };  
    this.isModalOpen = true;  
  }

  toggleSelectAll(event: any) {
    const isChecked = event.target.checked;
    this.customers.forEach(cus => {
      cus.selected = isChecked;
    });
  }

  onSelectionChange() {
    
    const selectedCustomers = this.customers.filter(cus => cus.selected);
    console.log(selectedCustomers);  
  }

  openModal() {
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
    this.isEditMode = false;
    this.isViewMode = false; 
    this.newCustomer = { CustomerNo: '', Name: '', Contact: '' }; 
  }

  hasSelectedCustomers(): boolean {
    return this.customers.some(cus => cus.selected);
  }

















 
  
}
