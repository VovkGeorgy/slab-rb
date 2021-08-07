import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PhonePipe } from './pipe/phone.pipe';
import { MatCardModule } from '@angular/material/card';
import { CardComponent } from './card/card.component';
import { MatDividerModule } from '@angular/material/divider';


@NgModule({
    declarations: [
        PhonePipe,
        CardComponent
    ],
    imports: [
        CommonModule,
        MatCardModule,
        MatDividerModule
    ],
    exports: [
        PhonePipe,
        CardComponent,
        MatDividerModule
    ]
})
export class SharedModule {
}
