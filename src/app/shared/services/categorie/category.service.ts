// category.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ICategory } from '../../types/category-type';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private apiUrl = 'https://magoe.fr/magoemakiti/api/json/searchCategorie2_json.php';

  constructor(private http: HttpClient) {}

  getCategories(): Observable<ICategory[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map(response => {
        const items = Object.values(response.itemRow); // récupérer tous les éléments

        // transformation en ICategory
        const categories: ICategory[] = items.map((item: any) => {
          const cat = item.cat;
          return {
            id: cat.idCategorie.toString(),
            img: cat.imgSrc, // ajouter si l'API fournit une image
            parent: cat.labelCategorie,
            children: item.subCat
            .map((sub: any) => sub.t_stock_sous_categorie_labelSousCategorie)
            .sort((a: string, b: string) => a.localeCompare(b)),
            productType: 'electronics',
            products: [],
            status: 'Show'
          } as ICategory;
        });

        // tri alphabétique sur parent
        categories.sort((a, b) => a.parent.localeCompare(b.parent));

        return categories;
      })
    );
  }
}
