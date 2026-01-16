import prodoct from '../models/ProductModel.js';

export const createProduct = async (req, res) => {
    try {
        const products = await prodoct.findAll();
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    } 
};

export function isAdmin(req, res, next) {
    if (req.user && req.user.role === 'admin') {
        next();
    } else {
        res.status(403).json({ message: 'Access denied. Admins only.' });
    }
};


export function customer(req, res, next) {
    if (req.user && req.user.role === 'customer') {
        next();
    } else {
        res.status(403).json({ message: 'Access denied. Customers only.' });
    }
};