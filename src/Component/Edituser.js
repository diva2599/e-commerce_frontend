import react from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useParams } from "react-router-dom";

const Edituser = () => {

  const [email,setEmail] = useState("diva@gmail.com")
  const [password, setPassword] = useState("")
  const [mobile, setMobile] = useState("")
  const [Firstname, setFirstname] = useState("")
  const [Lastname, setLastname] = useState("")
  const [gender, setGender] = useState("")
  const [image, setImage] = useState("")

const { id } = useParams();
  console.log(id)
async function getUserData ()
{
  
  let result = await fetch ("http://localhost:5000/" +id)  
  let data = await result.json()
  console.log(data.Email)
  setEmail (data.Email)
  setPassword(data.Password)
  setMobile(data.Mobile_Number)
  setFirstname(data.First_Name)
  setLastname(data.Last_Name)
  setGender(data.Gender)
  


}

async function updateData() 
{
    const formData = new FormData();
  formData.append("Email", email);
  formData.append("Password", password);
  formData.append("First_Name", Firstname);
  formData.append("Last_Name", Lastname);
  formData.append("Gender", gender);
  formData.append("Mobile_Number", mobile);
  formData.append("user_file", image);

     const response = await fetch(`http://localhost:5000/update/${id}`, {
      method: 'PUT',
       body: formData
    });
    console.log(response)
}

function handleImageChange (e)
{
   const file = e.target.files[0];
    setImage(file);
}

useEffect(() => {

  getUserData()
  

}, [])

    return (
        <div>
            <form>
                <h1>Edit User</h1>
  <div className="form-group">
    <label for="exampleInputEmail1">Email address</label>
    <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" placeholder="Enter email" value = {email} onChange={(e) => {setEmail(e.target.value)}}/>
  </div>
  <div className="form-group">
    <label for="exampleInputPassword1">Password</label>
    <input type="password" className="form-control" id="exampleInputPassword1" placeholder="Password" value = {password} onChange={(e) => {setPassword(e.target.value)}} />
  </div>
  <div className="form-group">
    <label for="exampleInputMobileNo1">Mobile Number</label>
    <input type="text" className="form-control" id="exampleInputMobileNo" placeholder="Mobile No." value = {mobile}  onChange={(e) => {setMobile(e.target.value)}}/>
  </div>
  <div className="form-group">
    <label for="exampleInputName1">First Name</label>
    <input type="text" className="form-control" id="exampleInputName1" placeholder="First Name" value = {Firstname} onChange={(e) => {setFirstname(e.target.value)}}/>
  </div>
  <div className="form-group">
    <label for="exampleInputLName">Last Name</label>
    <input type="text" className="form-control" id="exampleInputLName" placeholder="Last Name" value = {Lastname} onChange={(e) => {setLastname(e.target.value)}}/>
  </div>
  <div className="form-group">
  <label>Gender</label>
  <div className="form-check">
    <input
      className="form-check-input"
      type="radio"
      name="gender"
      id="male"
      value = {gender}
      checked={gender === "male"} 
      onClick={(e) => {setGender(e.target.value)}}
    />
    <label className="form-check-label" htmlFor="male">
      Male
    </label>
  </div>
  <div className="form-check">
    <input
      className="form-check-input"
      type="radio"
      name="gender"
      id="female"
      value = {gender}
      checked={gender === "female"} 
      onClick={(e) => {setGender(e.target.value)}}
    />
    <label className="form-check-label" htmlFor="female">
      Female
    </label>
  </div>
  <div className="form-check">
    <input
      className="form-check-input"
      type="radio"
      name="gender"
      id="other"
      value = {gender}
      checked={gender === "other"} 
      onClick={(e) => {setGender(e.target.value)}}
    />
    <label className="form-check-label" htmlFor="other">
      Other
    </label>
  </div>
</div>
<div className="form-group">
  <label for="exampleInputFile">Upload File</label>
  <input type="file" className="form-control" id="exampleInputFile"onChange={handleImageChange} />
</div>
  <button type="Button" className="btn btn-primary" onClick={updateData}>Submit</button>
</form>
        </div>
    )
}

export default Edituser
