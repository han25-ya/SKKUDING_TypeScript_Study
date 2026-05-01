export interface RestaurantData {
    name: string;
    address: string;
    phone: string;
}
export default class Restaurant {
    name: string;
    address: string;
    phone: string;
    constructor(name: string, address: string, phone: string);
    save(): void;
    static deleteByName(name: string): void;
    static fetchAll(cb: (restaurants: RestaurantData[]) => void): void;
    static findByName(name: string, cb: (restaurant: RestaurantData | undefined) => void): void;
}
