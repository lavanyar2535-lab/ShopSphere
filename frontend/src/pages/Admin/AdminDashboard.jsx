import { useEffect, useState } from "react";
import API from "../../services/api";
import "./AdminDashboard.css";

import DashboardCard from "../../components/admin/DashboardCard";
import SalesChart from "../../components/admin/SalesChart";
import OrderStatusChart from "../../components/admin/OrderStatusChart";
import RecentOrders from "../../components/admin/RecentOrders";
import LowStockProducts from "../../components/admin/LowStockProducts";
import TopSellingProducts from "../../components/admin/TopSellingProducts";
import Loader from "../../components/common/Loader";

function AdminDashboard() {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalUsers: 0,
    totalOrders: 0,
    totalRevenue: 0,
    recentOrders: [],
    orderStatusData: [],
    lowStockProducts: [],
    topSellingProducts: [],
  });

  const [loading, setLoading] = useState(true);

  const salesData = [
    { month: "Jan", revenue: 12000 },
    { month: "Feb", revenue: 18000 },
    { month: "Mar", revenue: 14000 },
    { month: "Apr", revenue: 25000 },
    { month: "May", revenue: 22000 },
    { month: "Jun", revenue: 30000 },
  ];

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      setLoading(true);

      const res = await API.get("/dashboard/stats");

      setStats(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="admin-dashboard">

      <h1>📊 Admin Dashboard</h1>

      {/* Dashboard Cards */}
      <div className="dashboard-cards"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "25px",
          marginTop: "30px",
          marginBottom: "30px",
        }}
      >
        <DashboardCard
          title="Products"
          value={stats.totalProducts}
          color="#2563eb"
          icon="📦"
        />

        <DashboardCard
          title="Users"
          value={stats.totalUsers}
          color="#16a34a"
          icon="👥"
        />

        <DashboardCard
          title="Orders"
          value={stats.totalOrders}
          color="#ea580c"
          icon="🧾"
        />

        <DashboardCard
          title="Revenue"
          value={`₹${stats.totalRevenue}`}
          color="#9333ea"
          icon="💰"
        />
      </div>

      {/* Charts */}
      <div className="dashboard-row">
        <SalesChart data={salesData} />

        <OrderStatusChart
          data={stats.orderStatusData || []}
        />
      </div>

      {/* Tables */}
      <div className="dashboard-bottom">
        <RecentOrders
          orders={stats.recentOrders || []}
        />

        <LowStockProducts
          products={stats.lowStockProducts || []}
        />
      </div>

      {/* Top Selling */}
      <TopSellingProducts
        products={stats.topSellingProducts || []}
      />

    </div>
  );
}

export default AdminDashboard;