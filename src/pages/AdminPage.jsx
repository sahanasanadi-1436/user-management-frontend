import { useEffect, useState } from "react";
import API from "../services/api";

function AdminPage() {

  const [users, setUsers] = useState([]);

  useEffect(() => {

    loadUsers();

  }, []);

  const loadUsers = async () => {

    const res = await API.get("/admin/users");

    setUsers(res.data);
  };
  

  return (
    <div>

      <h2>All Users</h2>

      <table border="1">

        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
          </tr>
        </thead>

        <tbody>

          {users.map((u) => (

            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.name}</td>
              <td>{u.email}</td>
            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default AdminPage;