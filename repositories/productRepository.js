const dbConnection = require("../config/db");

const PRODUCTS_TABLE_NAME = "products";

function getAllProducts(callback) {
    const sql = `SELECT * FROM ${PRODUCTS_TABLE_NAME}`;
    dbConnection.query(sql, callback);
}

function insertProduct(product, callback) {
    const { name, price, stock, category } = product;

    const sql = `
        INSERT INTO ${PRODUCTS_TABLE_NAME} (name, price, stock, category)
        VALUES (?, ?, ?, ?)
    `;

    dbConnection.query(sql, [name, price, stock, category], callback);
}

function updateProductPriceAndStockById(productId, updates, callback) {
    const { price, stock } = updates;

    const sql = `
        UPDATE ${PRODUCTS_TABLE_NAME}
        SET price = ?, stock = ?
        WHERE id = ?
    `;

    dbConnection.query(sql, [price, stock, productId], callback);
}

function deleteProductById(productId, callback) {
    const sql = `DELETE FROM ${PRODUCTS_TABLE_NAME} WHERE id = ?`;
    dbConnection.query(sql, [productId], callback);
}

module.exports = {
    getAllProducts,
    insertProduct,
    updateProductPriceAndStockById,
    deleteProductById
};
