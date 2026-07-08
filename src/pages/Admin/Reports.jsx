import DashboardLayout from "../../layouts/DashboardLayout";

const Reports = () => {

  const reports = [

    {
      id: 1,
      user: "Ali",
      reason: "Fake Product"
    },

    {
      id: 2,
      user: "Ahmed",
      reason: "Spam Listing"
    }

  ];

  return (

    <DashboardLayout>

      <h2 className="mb-4">Reported Content</h2>

      <table className="table table-striped">

        <thead>

          <tr>
            <th>ID</th>
            <th>User</th>
            <th>Reason</th>
          </tr>

        </thead>

        <tbody>

          {reports.map(report => (

            <tr key={report.id}>
              <td>{report.id}</td>
              <td>{report.user}</td>
              <td>{report.reason}</td>
            </tr>

          ))}

        </tbody>

      </table>

    </DashboardLayout>

  );

};

export default Reports;