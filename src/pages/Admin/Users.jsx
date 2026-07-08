import DashboardLayout from "../../layouts/DashboardLayout";

const Users = () => {

  const users = [

    {
      id: 1,
      name: "Ali",
      email: "ali@gmail.com"
    },

    {
      id: 2,
      name: "Ahmed",
      email: "ahmed@gmail.com"
    },

    {
      id: 3,
      name: "Sara",
      email: "sara@gmail.com"
    }

  ];

  return (

    <DashboardLayout>

      <h2 className="mb-4">Manage Users</h2>

      <table className="table table-hover">

        <thead>

          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
          </tr>

        </thead>

        <tbody>

          {users.map(user => (

            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
            </tr>

          ))}

        </tbody>

      </table>

    </DashboardLayout>

  );

};

export default Users;