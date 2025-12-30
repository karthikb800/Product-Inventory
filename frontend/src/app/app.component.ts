import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h1>Product Inventory Management System</h1>

    <form (ngSubmit)="saveProduct()">
      <input
        placeholder="Product Code"
        [(ngModel)]="product.productCode"
        name="productCode"
        required
      />

      <input
        placeholder="Product Name"
        [(ngModel)]="product.productName"
        name="productName"
        required
      />

      <input
        placeholder="Category"
        [(ngModel)]="product.category"
        name="category"
        required
      />

      <input
        type="number"
        placeholder="Price"
        [(ngModel)]="product.price"
        name="price"
        required
      />

      <button type="submit">
        {{ editIndex !== null ? 'Update Product' : 'Add Product' }}
      </button>
    </form>

    <hr />

    <table border="1" cellpadding="6">
      <tr>
        <th>Code</th>
        <th>Name</th>
        <th>Category</th>
        <th>Price</th>
        <th>Actions</th>
      </tr>

      <tr *ngFor="let p of products; let i = index">
        <td>{{ p.productCode }}</td>
        <td>{{ p.productName }}</td>
        <td>{{ p.category }}</td>
        <td>{{ p.price }}</td>
        <td>
          <button (click)="editProduct(i)">Edit</button>
          <button (click)="deleteProduct(i)">Delete</button>
        </td>
      </tr>
    </table>
  `
})
export class AppComponent {

  products: any[] = [];

  product = {
    productCode: '',
    productName: '',
    category: '',
    price: null
  };

  editIndex: number | null = null;

  saveProduct() {
    if (this.editIndex !== null) {
      // UPDATE
      this.products[this.editIndex] = { ...this.product };
      this.editIndex = null;
    } else {
      // CREATE
      this.products.push({ ...this.product });
    }
    this.resetForm();
  }

  editProduct(index: number) {
    this.product = { ...this.products[index] };
    this.editIndex = index;
  }

  deleteProduct(index: number) {
    this.products.splice(index, 1);
  }

  resetForm() {
    this.product = {
      productCode: '',
      productName: '',
      category: '',
      price: null
    };
  }
}
