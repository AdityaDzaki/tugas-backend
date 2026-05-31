const productRepository = require("../repositories/productRepository");

// GET semua produk
function listProducts(req, res) {
    productRepository.getAllProducts((error, results) => {
        if (error) return res.status(500).json(error);

        res.json(results);
    });
}

// POST produk baru
function createProduct(req, res) {
    const { name, price, stock, category } = req.body;

    productRepository.insertProduct(
        { name, price, stock, category },
        (error) => {
            if (error) return res.status(500).json(error);

            res.status(201).json({
                message: "Produk berhasil ditambahkan"
            });
        }
    );
}

// PUT update harga dan stok
function updateProductById(req, res) {
    const productId = req.params.id;
    const { price, stock } = req.body;

    productRepository.updateProductPriceAndStockById(
        productId,
        { price, stock },
        (error) => {
            if (error) return res.status(500).json(error);

            res.json({
                message: "Produk berhasil diupdate"
            });
        }
    );
}

// DELETE produk
function deleteProductById(req, res) {
    const productId = req.params.id;

    productRepository.deleteProductById(productId, (error) => {
        if (error) return res.status(500).json(error);

        res.json({
            message: "Produk berhasil dihapus"
        });
    });
}

module.exports = {
    listProducts,
    createProduct,
    updateProductById,
    deleteProductById,
    // Backward-compatible names (jaga behavior bila ada import lama)
    getProducts: listProducts,
    updateProduct: updateProductById,
    deleteProduct: deleteProductById
};