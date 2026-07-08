import DashboardLayout from "../../layouts/DashboardLayout";

const AdminDashboard = () => {
  return (
    <DashboardLayout>

      <h2 className="mb-4">Admin Dashboard</h2>

      <div className="row">

        <div className="col-md-3">
          <div className="card p-3 text-center shadow">
            <h5>Total Users</h5>
            <h2>245</h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card p-3 text-center shadow">
            <h5>Products</h5>
            <h2>120</h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card p-3 text-center shadow">
            <h5>Services</h5>
            <h2>74</h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card p-3 text-center shadow">
            <h5>Bookings</h5>
            <h2>95</h2>
          </div>
        </div>

      </div>

    </DashboardLayout>
  );
};

export default AdminDashboard;