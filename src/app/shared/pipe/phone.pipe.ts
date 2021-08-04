import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'phone'
})
export class PhonePipe implements PipeTransform {

    transform(rawNum: string): string {
        const part1 = rawNum.substr(0, 4);
        const part2 = rawNum.substr(3, 2);
        const part3 = rawNum.substr(5, 3);
        const part4 = rawNum.substr(7, 2);
        const part5 = rawNum.substr(9, 2);
        return part1 + '(' + part2 + ')' + part3 + '-' + part4 + '-' + part5;
    }

}
