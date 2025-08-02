import react, { useEffect } from "react";
import { useState } from "react";

const User = () => {

  const [user, setUser] = useState([])
  async function getUserList ()
  {

    let result = await fetch ("http://localhost:5000/")
    const data = await result.json();
      setUser(data);
  }

  async function deleteData(id)
  {
    console.log(id)
     const response = await fetch(`http://localhost:5000/delete/${id}`, {
      method: 'DELETE',
    });
  }

  useEffect (() => {

    getUserList()
    console.log(user)
  }, [])

  

    return (

        <div>
            <table class="table">
  <thead>
    <tr>
      <th scope="col">#</th>
      <th scope="col">First</th>
      <th scope="col">Last</th>
      <th scope="col">Gender</th>
       <th scope="col">Email</th>
        <th scope="col">Mobile</th>
         <th scope="col">Password</th>
         <th scope="col">image</th>
        <th scope="col">Action</th>
      
    </tr>
  </thead>
  <tbody>
 {user.map((item, index) => (
          <tr key={item.id}>
            <th scope="row">#</th>
            <td>{item.First_Name}</td>
            <td>{item.Last_Name}</td>
            <td>{item.Gender}</td>
            <td>{item.Email}</td>
            <td>{item.Mobile_Number}</td>
            <td>{item.Password}</td>
            <td><img src={`http://localhost:5000/uplode/${item.user_file}`} alt="user" width="50" height="50" />
            {item.user_file}</td>
            <td>edit / 
            <div onClick={() => {
                deleteData(item._id)
            }}> 

                delete


                </div>
                
                </td>
          </tr>
        ))}

  </tbody>
</table>
        </div>
    )
}

export default User