import { Component, OnInit, Renderer2 } from '@angular/core';
import { NgbDateStruct } from '@ng-bootstrap/ng-bootstrap';

@Component({
    selector: 'app-components',
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.scss']
})

export class HomeComponent implements OnInit {
    page = 4;
    page1 = 5;
    focus;
    focus1;
    focus2;
    date: { year: number, month: number };
    model: NgbDateStruct;

    constructor(private renderer: Renderer2) {
    }

    // isWeekend(date: NgbDateStruct) {
    //     const d = new Date(date.year, date.month - 1, date.day);
    //     return d.getDay() === 0 || d.getDay() === 6;
    // }
    //
    // isDisabled(date: NgbDateStruct, current: { month: number }) {
    //     return date.month !== current.month;
    // }

    ngOnInit(): void {
        const inputGroup = document.getElementsByClassName('input-group');
        for (let i = 0; i < inputGroup.length; i++) {
            inputGroup[i].children[0].addEventListener('focus', () => {
                inputGroup[i].classList.add('input-group-focus');
            });
            inputGroup[i].children[0].addEventListener('blur', () => {
                inputGroup[i].classList.remove('input-group-focus');
            });
        }
    }

}
