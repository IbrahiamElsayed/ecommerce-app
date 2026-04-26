import { Component } from '@angular/core';


@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  products = [
  { name: 'Product 1', price: 100, img: '/images/1.jpg' },
  { name: 'Product 2', price: 200, img: '/images/2.jpg' },
  { name: 'Product 3', price: 300, img: '/images/3.jpeg' },
  { name: 'Product 4', price: 400, img: '/images/4.jpg' }
];
}
