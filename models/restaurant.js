import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const p = path.join(__dirname, '..', 'data', 'restaurant.json');
const getRestaurantsFromFile = (cb) => {
    fs.readFile(p, (err, fileContent) => {
        if (err) {
            cb([]);
            return;
        }
        cb(JSON.parse(fileContent.toString()));
    });
};
export default class Restaurant {
    constructor(name, address, phone) {
        this.name = name;
        this.address = address;
        this.phone = phone;
    }
    save() {
        getRestaurantsFromFile(restaurants => {
            const existingIndex = restaurants.findIndex(r => r.name === this.name);
            if (existingIndex === -1) {
                restaurants.push(this);
            }
            else {
                restaurants[existingIndex] = this;
            }
            fs.writeFile(p, JSON.stringify(restaurants), err => {
                if (err)
                    console.log(err);
            });
        });
    }
    static deleteByName(name) {
        getRestaurantsFromFile(restaurants => {
            const updated = restaurants.filter(r => r.name !== name);
            fs.writeFile(p, JSON.stringify(updated), err => {
                if (err)
                    console.log(err);
            });
        });
    }
    static fetchAll(cb) {
        getRestaurantsFromFile(cb);
    }
    static findByName(name, cb) {
        getRestaurantsFromFile(restaurants => {
            cb(restaurants.find(r => r.name === name));
        });
    }
}
//# sourceMappingURL=restaurant.js.map