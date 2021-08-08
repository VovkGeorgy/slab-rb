import { Component, OnInit } from '@angular/core';
import { ProductTypeModel } from '../../models/product-type-model';
import { ProductTypes } from '../../models/product-types';
import { ExternalServiceModel } from '../../models/external-service-model';

@Component({
    selector: 'app-external-services',
    templateUrl: './external-services.component.html',
    styleUrls: ['./external-services.component.scss']
})
export class ExternalServicesComponent implements OnInit {

    externalServices: ExternalServiceModel[] = [
        {
            title: 'Instagram',
            image: 'assets/img/external-services/instagram.png',
            url: 'https://www.instagram.com/slab_rb/'
        },{
            title: 'Kufar',
            image: 'assets/img/external-services/kufar.png',
            url: 'https://www.kufar.by/user/6224435'
        },{
            title: 'Deal',
            image: 'assets/img/external-services/deal-by.png',
            url: 'https://mosty.deal.by/c524852-marabyan-grigorij-arsenovich.html'
        },{
            title: 'Flagma',
            image: 'assets/img/external-services/flagma.png',
            url: 'https://flagma.by/1995438/'
        }
    ];

    constructor() {
    }

    ngOnInit(): void {
    }

}
