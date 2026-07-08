import DashboardLayout from "../../layouts/DashboardLayout";

const Listings = () => {

  const listings = [
    {
      id: 1,
      title: "Gaming Laptop",
      status: "Approved"
    },
    {
      id: 2,
      title: "Graphic Design Service",
      status: "Pending"
    }
  ];

  return (
    <DashboardLayout>

      <h2 className="mb-4">Manage Listings</h2>

      <table className="table table-bordered">

        <thead>

          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Status</th>
          </tr>

        </thead>

        <tbody>

          {listings.map(item => (

            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.title}</td>
              <td>{item.status}</td>
            </tr>

          ))}

        </tbody>

      </table>

    </DashboardLayout>
  );
};

export default Listings;