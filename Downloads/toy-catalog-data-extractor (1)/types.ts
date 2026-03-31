
export type ProductCategory = 
  | 'Arts and Crafts' 
  | 'Toys' 
  | 'Soft Toys' 
  | 'Books' 
  | 'Infants' 
  | 'Scooter' 
  | 'Games' 
  | 'Sports' 
  | 'Wooden Toys' 
  | 'RC Cars';

export interface Product {
  Name: string;
  SKU: number;
  MRP: number;
  Category: ProductCategory;
  Description: string;
}
