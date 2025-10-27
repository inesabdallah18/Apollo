import { Injectable } from '@angular/core';
import { Product } from '../model/product';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
<<<<<<< HEAD

=======
>>>>>>> ea95fd9c2910808f40e98d60a78f50e2562d919d

@Injectable({
  providedIn: 'root'
})
export class ProductService {
<<<<<<< HEAD
 api= 'http://localhost:3000/product';
 
  constructor(private http:HttpClient) { }

=======
    api = 'http://localhost:3000/products'
  Product:Product[]=[
    {id:1, title:'iphone 15',price:2500, quantity : 5, image:"../../assets/images/iphone1.jpg"},
    {id:2, title:'iphone 16' ,price:3000, quantity : 0, image:"../../assets/images/iphone2.jpg"},
    {id:3, title :'iphone14' ,price:3500, quantity :8, image: "../../assets/images/iphone3.jpg"}
     ]
  constructor(private http:HttpClient) { }
>>>>>>> ea95fd9c2910808f40e98d60a78f50e2562d919d


  getcalcul(list:any[],criteria:string, value:any){
      let nb=0
      for (let i in list){
        if (list[i][criteria]==value){
          nb++
        }
      }
      return nb
  }
<<<<<<< HEAD
getAllProduct():Observable<Product[]>{

  return this.http.get<Product[]>('http://localhost:3000/product')
=======

    getAllProducts():Observable<Product[]>{
      return this.http.get<Product[]>(this.api)
    }

    getProductById(id:number):Observable<Product>{
      return this.http.get<Product>(this.api+'/'+id)
    }
    createProduct(product:Product):Observable<Product>{
      return this.http.post<Product>(this.api,product)
    }
    deleteProductById(id:number):Observable<Product>{
      return this.http.delete<Product>(this.api+'/'+id)
    }
    updateProduct(prod:Product,id:number):Observable<Product>{
      return this.http.put<Product>(this.api+'/'+id,prod)
    }
>>>>>>> ea95fd9c2910808f40e98d60a78f50e2562d919d
}

getProductById(id: number): Observable<Product> {
  return this.http.get<Product>(this.api +'/'+id);
}

addProduct(product: 
{ id: string; title: string; price: string; quantity: string; image: string }):
 Observable<any> {
  return this.http.post<any>(this.api, product);
}

deleteProduct(id: number): Observable<any> {
  return this.http.delete<any>(`${this.api}/${id}`);  // Suppression du produit via son ID
}

updateProduct(prod:Product,id:number): Observable<Product> {
  return this.http.put<Product>(this.api +'/'+id,prod); 
}




}



