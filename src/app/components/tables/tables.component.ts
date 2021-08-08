import { Component, OnInit } from '@angular/core';
import { ProductTypeModel } from '../../models/product-type-model';
import { ProductTypes } from '../../models/product-types';

@Component({
    selector: 'app-tables',
    templateUrl: './tables.component.html',
    styleUrls: ['./tables.component.scss']
})
export class TablesComponent implements OnInit {

    readonly tables: ProductTypeModel[] = [{
        type: ProductTypes.TABLE,
        title: '',
        image: './assets/img/table/table_1_1.jpg',
        description: 'Ни один предмет мебели в вашей прекрасной квартире/доме не сможет украсить её лучше, чем изделия из наших рук'
    }, {
        type: ProductTypes.TABLE,
        title: '',
        image: './assets/img/table/table_1_2.jpg',
        description: 'Мы переосмысливаем понятие стиля! Разве это не прекрасно?'
    }, {
        type: ProductTypes.TABLE,
        title: '',
        image: './assets/img/table/table_1_3.jpg',
        description: 'Со спилами круглой формы я уже привык работать, а в этом случае сложилась великолепная композиция из разных частей'
    }, {
        type: ProductTypes.TABLE,
        title: '',
        image: './assets/img/table/table_2_1.jpg',
        description: 'В этой столешнице мы попытались максимально достоверно запечатлить всю фактуру спила'
    }, {
        type: ProductTypes.TABLE,
        title: '',
        image: './assets/img/table/table_2_2.jpg',
        description: 'Голубой цвет смолы был выбран не случайно🤨. Решение было принято с мыслями, будто спил "застыл" в чистейшей морской воде'
    }, {
        type: ProductTypes.TABLE,
        title: '',
        image: './assets/img/table/table_2_3.jpg',
        description: 'Взгляните на края - словно опустившись на морское дно мы любуемся прекрасным коралловым рифом. '
    }, {
        type: ProductTypes.TABLE,
        title: '',
        image: './assets/img/table/table_3_1.jpg',
        description: 'Уникальный стол из слэба горного тополя украсит любой дом , добавит уют, стиль и незабываемые впечатления вам и вашим дорогим гостям,'
    }, {
        type: ProductTypes.TABLE,
        title: '',
        image: './assets/img/table/table_3_2.jpg',
        description: 'Теперь переживать из-за незваного визита не придётся , ведь совершенно любое угощение здесь будет смотреться в сто раз привлекательней и вкуснее'
    }, {
        type: ProductTypes.TABLE,
        title: '',
        image: './assets/img/table/table_3_3.jpg',
        description: 'Мебель должна не только служить по назначению , но так же быть экологичной, высококачественной и безусловно красивой'
    }, {
        type: ProductTypes.TABLE,
        title: '',
        image: './assets/img/table/table_6_1.jpg',
        description: 'Почему именно каповый тополь🤔? Именно с этого дерева я начал свой путь'
    }, {
        type: ProductTypes.TABLE,
        title: '',
        image: './assets/img/table/table_6_2.jpg',
        description: ' Даже когда я не знал, что из себя представляет кап, и с чем его "едят" - меня поражало как из самого обычного дерева получается такая красота'
    }, {
        type: ProductTypes.TABLE,
        title: '',
        image: './assets/img/table/table_6_3.jpg',
        description: 'Эти шелковые переливы, "тигровые"пятна - просто сводят с ума, Количество и размеры каповых вкраплений в этих слэбах - поражает'
    }, {
        type: ProductTypes.TABLE,
        title: '',
        image: './assets/img/table/table_4_1.jpg',
        description: 'Столешница стола bp из слэба изготавливается из следующих пород дерева:\n' +
            'Сосна, Дуб, Ясень, Граб, Карагач, Орех.\n' +
            'Самым распространенным вариантом столешницы эпоксидного стола является ясень благодаря своей уникально богатой структуре. \n' +
            'Подстолье для столешницы может быть металлическим или деревянным\n' +
            'Покрывается стол река специальным полиуретановым полуматовым лаком'
    }, {
        type: ProductTypes.TABLE,
        title: '',
        image: './assets/img/table/table_4_2.jpg',
        description: 'Разве можно наплевательски относится к тому месту, где ты проводишь половину своей жизни?'
    }, {
        type: ProductTypes.TABLE,
        title: '',
        image: './assets/img/table/table_4_3.jpg',
        description: 'Речь пойдет об устройстве офиса!! А именно - самого важного составляющего, после работника - рабочее место'
    }, {
        type: ProductTypes.TABLE,
        title: '',
        image: './assets/img/table/table_4_4.jpg',
        description: 'Ничто не украсит ваш конференц зал, ваш офис, кабинет - как потрясающий воображение стол'
    }, {
        type: ProductTypes.TABLE,
        title: '',
        image: './assets/img/table/table_5_1.jpg',
        description: 'Я назвал его "Сердце Кая'
    }, {
        type: ProductTypes.TABLE,
        title: '',
        image: './assets/img/table/table_5_2.jpg',
        description: 'Бывает, хочется сделать что-то своё. Взбрело в голову, и всё тут. В такие моменты я начинаю работу не раздумывая'
    }, {
        type: ProductTypes.TABLE,
        title: '',
        image: './assets/img/table/table_5_3.jpg',
        description: 'Полюбуйтесь на результат моих трудов, ведь на мой взгляд - прекрасная композиция вышла'
    }];

    constructor() {
    }

    ngOnInit(): void {
    }
}
