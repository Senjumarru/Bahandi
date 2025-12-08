import BurgerDetailPage from "../pages/BurgerDetailPage";
import BurgersPage from "../pages/BurgersPage";
import CartPage from "../pages/CartPage";
import DrinkDetailPage from "../pages/DrinkDetailPage";
import DrinksPage from "../pages/DrinksPage";

import {
    BURGERS_PAGE_ROUTE,
    BURGER_DETAIL_ROUTE,
    DRINKS_PAGE_ROUTE,
    DRINK_DETAIL_ROUTE,
    CART_PAGE_ROUTE
} from "./consts";

export const routes = [
    { path: BURGERS_PAGE_ROUTE, element: BurgersPage },
    { path: BURGER_DETAIL_ROUTE, element: BurgerDetailPage },

    { path: DRINKS_PAGE_ROUTE, element: DrinksPage },
    { path: DRINK_DETAIL_ROUTE, element: DrinkDetailPage },

    { path: CART_PAGE_ROUTE, element: CartPage },
];
