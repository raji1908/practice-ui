import { inject, Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { catchError, of, tap } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class OrdersService {
  private http = inject(HttpClient);

  fetchOrders() {
    console.log("Fetching customer orders...");
    return this.http.get("/orders/api/orders", { responseType: "json" }).pipe(
      tap((orders) => {
        console.log("Fetched orders:", orders);
      }),
      catchError((error) => {
        console.error("Error fetching orders:", error);
        return of([]); // Return an empty array or handle the error as needed
      })
    );
  }
}