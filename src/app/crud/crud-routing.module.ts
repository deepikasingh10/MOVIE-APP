import { RouterModule, Routes } from "@angular/router";
import { CrudComponent } from "./crud.component";
import { NgModule } from "@angular/core";

const crudRoutes: Routes = [
    {
        path:'',
        component : CrudComponent
    }
];

@NgModule({
    imports: [RouterModule.forChild(crudRoutes)],
    exports:[RouterModule]
})
export class CrudRoutingModule{}