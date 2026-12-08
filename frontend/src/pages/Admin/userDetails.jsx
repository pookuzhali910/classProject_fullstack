import { useEffect } from "react";
import API from "../../components/FormSchema/api";
import { useState } from "react";

function UserDetails() {
  const[userdata, setUserdata] = useState([]);
  const token = localStorage.getItem("token");

  const getdata = async () => {
    try {
      console.log(token);
      const response = await API.get("/api/users/getusers", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.data.success === true) {
        setUserdata(response.data.data);
      } else {
        console.log(response.data.message);
      }
    } catch (error) {
      console.error(error.response.data);
    }
  };
     useEffect(() => {
    getdata();
  }, []);
  const handledelete = async (userID) => {
    try {
      const response = await API.delete(`/api/user/delete/${userID}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.data.success === true) {
        alert("User deleted");
        getdata();
      } else {
        console.log(response.data);
      }
    } catch (error) {
      console.log(error.response.data);
    }
  };
    return ( 
        <div>
            <h1>User details</h1>
            <table>
                <thead>
                  <tr>
                    <th>S.no</th>
                    <th>user id</th>
                    <th>name</th>
                    <th>email</th>
                    <th>age </th>
                    </tr>
                </thead>
                <tbody>
                    {userdata.map((user, index)=>(
                        <tr key={user._id}>
                            <td>{index +1} </td>
                            <td>{user._id} </td>
                            <td>{user.name} </td>
                            <td>{user.email} </td>
                            <td>{user.age} </td>

                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
     );
}

export default UserDetails;