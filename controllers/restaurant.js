import Restaurant from '../models/restaurant.js';
export const getRestaurants = (_req, res, _next) => {
    Restaurant.fetchAll((restaurants) => {
        res.render('index', { content: restaurants, pageTitle: 'Home' });
    });
};
export const getRestaurantByName = (req, res, _next) => {
    Restaurant.findByName(req.params.name, (restaurant) => {
        if (restaurant) {
            res.render('index', { content: restaurant, pageTitle: restaurant.name });
        }
        else {
            res.status(404).render('404', { error: '해당 맛집 정보가 존재하지 않습니다.' });
        }
    });
};
export const AddRestaurant = (req, res, _next) => {
    const name = req.body.name;
    const address = req.body.address;
    const phone = req.body.phone;
    const restaurant = new Restaurant(name, address, phone);
    Restaurant.findByName(name, (existing) => {
        if (existing) {
            res.status(404).render('404', { error: '이미 해당 맛집 정보가 존재합니다.' });
        }
        else {
            restaurant.save();
            res.render('index', { content: { name, address, phone }, pageTitle: restaurant.name });
        }
    });
};
export const AddRestaurantPage = (_req, res, _next) => {
    res.render('add', { editing: false });
};
export const deleteRestaurant = (req, res, _next) => {
    Restaurant.findByName(req.params.name, (existing) => {
        if (!existing) {
            res.status(404).render('404', { error: '이미 해당 맛집 정보가 존재하지 않습니다.' });
        }
        else {
            Restaurant.deleteByName(req.params.name);
            res.render('index', { content: { name: existing.name, address: existing.address, phone: existing.phone } });
        }
    });
};
export const editRestaurant = (req, res, _next) => {
    const name = req.query.name;
    const address = req.query.address;
    const phone = req.query.phone;
    const restaurant = new Restaurant(name, address, phone);
    Restaurant.findByName(name, (existing) => {
        if (!existing) {
            res.status(404).render('404', { error: '이미 해당 맛집 정보가 존재하지 않습니다.' });
        }
        else {
            restaurant.save();
            res.render('index', { content: { name, address, phone }, pageTitle: restaurant.name });
        }
    });
};
//# sourceMappingURL=restaurant.js.map