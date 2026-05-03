import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Product } from './product.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  searchQuery = '';
  numberWarning = false;

  products: Product[] = [
    {
      id: 1,
      name: 'Wireless Headphones',
      price: 99.99,
      category: 'Electronics',
      rating: 4.5,
      image: 'https://placehold.co/300x200/4f46e5/white?text=Headphones',
      description: 'Premium sound quality with noise cancellation.'
    },
    {
      id: 2,
      name: 'Running Shoes',
      price: 79.99,
      category: 'Sports',
      rating: 4.2,
      image: 'https://placehold.co/300x200/0891b2/white?text=Running+Shoes',
      description: 'Lightweight and breathable for long runs.'
    },
    {
      id: 3,
      name: 'Coffee Maker',
      price: 49.99,
      category: 'Kitchen',
      rating: 4.7,
      image: 'https://placehold.co/300x200/059669/white?text=Coffee+Maker',
      description: 'Brew the perfect cup every morning.'
    },
    {
      id: 4,
      name: 'Mechanical Keyboard',
      price: 129.99,
      category: 'Electronics',
      rating: 4.8,
      image: 'https://placehold.co/300x200/7c3aed/white?text=Keyboard',
      description: 'Tactile feedback with RGB backlighting.'
    },
    {
      id: 5,
      name: 'Yoga Mat',
      price: 29.99,
      category: 'Sports',
      rating: 4.3,
      image: 'https://placehold.co/300x200/db2777/white?text=Yoga+Mat',
      description: 'Non-slip surface for all yoga styles.'
    },
    {
      id: 6,
      name: 'Blender Pro',
      price: 89.99,
      category: 'Kitchen',
      rating: 4.1,
      image: 'https://placehold.co/300x200/d97706/white?text=Blender',
      description: 'Powerful motor for smoothies and soups.'
    }
  ];

  onSearchQueryChange(value: string): void {
    const sanitized = value.replace(/[0-9]/g, '');
    this.numberWarning = sanitized !== value;
    this.searchQuery = sanitized;
  }

  get filteredProducts(): Product[] {
    const query = this.searchQuery.trim().toLowerCase();

    if (!query) {
      return this.products;
    }

    return this.products.filter((product) =>
      product.name.toLowerCase().includes(query)
    );
  }
}
