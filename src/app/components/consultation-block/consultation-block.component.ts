import { Component, OnInit } from '@angular/core';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-consultation-block',
  templateUrl: './consultation-block.component.html',
  styleUrls: ['./consultation-block.component.scss']
})
export class ConsultationBlockComponent implements OnInit {

  phoneNumber = environment.phoneNumber;

  constructor() { }

  ngOnInit(): void {
  }

}
