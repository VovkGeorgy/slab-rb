import { Component, OnInit } from '@angular/core';
import { ProductTypeModel } from '../../models/product-type-model';
import { ProductTypes } from '../../models/product-types';

@Component({
    selector: 'app-product-types',
    templateUrl: './product-types.component.html',
    styleUrls: ['./product-types.component.scss']
})
export class ProductTypesComponent implements OnInit {

    products: ProductTypeModel[] = [
        {
            type: ProductTypes.SLAB_FRONT,
            title: 'Слэбы поперечные',
            description: 'Поперечные слэбы различных пород деревьев',
            image: 'assets/img/svg/slab-front.svg',
            url: ProductTypes.SLAB_FRONT
        },
        {
            type: ProductTypes.SLAB_SIDE,
            title: 'Слэбы продольные',
            description: 'Продольные слэбы различных пород деревьев',
            image: 'assets/img/svg/slab-side.svg',
            url: ProductTypes.SLAB_SIDE
        },
        {
            type: ProductTypes.TABLE,
            title: 'Столы',
            description: 'Столы из слэбов и эпоксидной смолы',
            image: 'assets/img/svg/table.svg',
            url: ProductTypes.TABLE
        },
        {
            type: ProductTypes.INTERIOR_ITEMS,
            title: 'Элементы интерьера',
            description: 'Светильники, панно, зеркала',
            image: 'assets/img/svg/furniture.svg',
            url: ProductTypes.INTERIOR_ITEMS
        }
    ];

    constructor() {
    }

    ngOnInit(): void {
    }

}
