import { Component, OnInit, Renderer2 } from '@angular/core';
import { NgbDateStruct } from '@ng-bootstrap/ng-bootstrap';

@Component({
    selector: 'app-components',
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.scss']
})

export class HomeComponent implements OnInit {

    constructor() {
    }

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
