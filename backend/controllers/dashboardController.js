const Product = require("../models/Product");
const User = require("../models/User");
const Order = require("../models/Order");

const getDashboardStats = async (req, res) => {
  try {
    // Counts
    const totalProducts = await Product.countDocuments();
    const totalUsers = await User.countDocuments();
    const totalOrders = await Order.countDocuments();

    // Fetch all products
    const products = await Product.find();

    // Fetch all orders
    const orders = await Order.find()
      .populate("user", "name")
      .sort({ createdAt: -1 });

    // Total Revenue
    const totalRevenue = orders.reduce(
      (sum, order) => sum + order.totalAmount,
      0
    );

    // Recent Orders
    const recentOrders = orders.slice(0, 5).map((order) => ({
      customer: order.user?.name || "Unknown",
      amount: order.totalAmount,
      status: order.orderStatus,
    }));

    // Order Status Data
    const orderStatusMap = {};

    orders.forEach((order) => {
      const status = order.orderStatus;

      orderStatusMap[status] =
        (orderStatusMap[status] || 0) + 1;
    });

    const orderStatusData = Object.keys(orderStatusMap).map(
      (status) => ({
        status,
        value: orderStatusMap[status],
      })
    );

    // Low Stock Products
    const lowStockProducts = products
      .filter((product) => product.stock <= 5)
      .map((product) => ({
        title: product.title,
        stock: product.stock,
      }));

const topSellingProductsMap = {};

orders.forEach((order) => {
  order.items.forEach((item) => {
    const productId = item.product.toString();

    if (!topSellingProductsMap[productId]) {
      topSellingProductsMap[productId] = {
        sold: 0,
      };
    }

    topSellingProductsMap[productId].sold += item.quantity;
  });
});


const topSellingProducts = [];

for (const productId in topSellingProductsMap) {
  const product = await Product.findById(productId);

  if (product) {
    topSellingProducts.push({
      title: product.title,
      sold: topSellingProductsMap[productId].sold,
    });
  }
}

topSellingProducts.sort(
  (a, b) => b.sold - a.sold
);


    // Response
    res.json({
      totalProducts,
      totalUsers,
      totalOrders,
      totalRevenue,
      recentOrders,
      orderStatusData,
      lowStockProducts,
      topSellingProducts,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getDashboardStats,
};