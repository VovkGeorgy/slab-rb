import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule } from '@angular/forms';
import { NouisliderModule } from 'ng2-nouislider';
import { JwBootstrapSwitchNg2Module } from 'jw-bootstrap-switch-ng2';
import { RouterModule } from '@angular/router';

import { BasicelementsComponent } from './basicelements/basicelements.component';
import { NavigationComponent } from './navigation/navigation.component';
import { TypographyComponent } from './typography/typography.component';
import { HomeComponent } from './home.component';
import { NotificationComponent } from './notification/notification.component';
import { NgbdModalComponent } from './modal/modal.component';
import { NgbdModalContent } from './modal/modal.component';
import { GeneralInfoComponent } from './general-info/general-info.component';
import { ProductTypesComponent } from './product-types/product-types.component';
import { SlabFrontComponent } from './slab-front/slab-front.component';
import { ConsultationBlockComponent } from './consultation-block/consultation-block.component';
import { SharedModule } from '../shared/shared.module';
import { TablesComponent } from './tables/tables.component';
import { MatCardModule } from '@angular/material/card';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        NgbModule,
        NouisliderModule,
        RouterModule,
        JwBootstrapSwitchNg2Module,
        SharedModule,
    ],
    declarations: [
        HomeComponent,
        BasicelementsComponent,
        NavigationComponent,
        TypographyComponent,
        NotificationComponent,
        NgbdModalComponent,
        NgbdModalContent,
        GeneralInfoComponent,
        ProductTypesComponent,
        SlabFrontComponent,
        ConsultationBlockComponent,
        TablesComponent
    ],
    entryComponents: [NgbdModalContent],
    exports: [HomeComponent]
})
export class HomeModule {
}
