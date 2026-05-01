import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import RestaurantRoutes from './routes/restaurant.js';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
app.set('view engine', 'ejs');
app.set('views', './views');
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(RestaurantRoutes);
app.use((req, res) => {
    res.status(404).render('404', { error: 'Page Not Found' });
});
app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});
//# sourceMappingURL=app.js.map