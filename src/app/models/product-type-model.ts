import { ProductTypes } from './product-types';

export interface ProductTypeModel {
    type: ProductTypes;
    title: string;
    description: string;
    image: string;
    url?: string;
    class?: string;
}
