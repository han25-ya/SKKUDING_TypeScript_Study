import type { Request, Response, NextFunction } from 'express';
export declare const getRestaurants: (_req: Request, res: Response, _next: NextFunction) => void;
export declare const getRestaurantByName: (req: Request, res: Response, _next: NextFunction) => void;
export declare const AddRestaurant: (req: Request, res: Response, _next: NextFunction) => void;
export declare const AddRestaurantPage: (_req: Request, res: Response, _next: NextFunction) => void;
export declare const deleteRestaurant: (req: Request, res: Response, _next: NextFunction) => void;
export declare const editRestaurant: (req: Request, res: Response, _next: NextFunction) => void;
