import react from "react";
import { useState } from "react";

const Registration = () => {

const [email,setEmail] = useState("")
const [password, setPassword] = useState("")
const [mobile, setMobile] = useState("")
const [Firstname, setFirstname] = useState("")
const [Lastname, setLastname] = useState("")
const [gender, setGender] = useState("")
const [image, setImage] = useState("")
async function submit_data ()
{
    
const formData = new FormData();
  formData.append("Email", email);
  formData.append("Password", password);
  formData.append("First_Name", Firstname);
  formData.append("Last_Name", Lastname);
  formData.append("Gender", gender);
  formData.append("Mobile_Number", mobile);
  formData.append("user_file", image);

    const response = await fetch('http://localhost:5000/submit', {
      method: 'POST',
      body: formData
    });

    const data = await response.json();
    console.log('Response:', data);
    alert('Submitted!');
}

function handleImageChange (e)
{
   const file = e.target.files[0];
    setImage(file);
}
    return (
        <div>
            <form>
  <div className="form-group">
    <label for="exampleInputEmail1">Email address</label>
    <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" placeholder="Enter email"onChange={(e) => {setEmail(e.target.value)}}/>
  </div>
  <div className="form-group">
    <label for="exampleInputPassword1">Password</label>
    <input type="password" className="form-control" id="exampleInputPassword1" placeholder="Password" onChange={(e) => {setPassword(e.target.value)}}/>
  </div>
  <div className="form-group">
    <label for="exampleInputMobileNo1">Mobile Number</label>
    <input type="text" className="form-control" id="exampleInputMobileNo" placeholder="Mobile No."onChange={(e) => {setMobile(e.target.value)}}/>
  </div>
  <div className="form-group">
    <label for="exampleInputName1">First Name</label>
    <input type="text" className="form-control" id="exampleInputName1" placeholder="First Name"onChange={(e) => {setFirstname(e.target.value)}}/>
  </div>
  <div className="form-group">
    <label for="exampleInputLName">Last Name</label>
    <input type="text" className="form-control" id="exampleInputLName" placeholder="Last Name"onChange={(e) => {setLastname(e.target.value)}}/>
  </div>
  <div className="form-group">
  <label>Gender</label>
  <div className="form-check">
    <input
      className="form-check-input"
      type="radio"
      name="gender"
      id="male"
      value="male"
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
      value="female"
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
      value="other"
      onClick={(e) => {setGender(e.target.value)}}
    />
    <label className="form-check-label" htmlFor="other">
      Other
    </label>
  </div>
</div>
<div className="form-group">
  <label for="exampleInputFile">Upload File</label>
  <input type="file" className="form-control" id="exampleInputFile" onChange={handleImageChange}/>
</div>
  <button type="Button" className="btn btn-primary"onClick={submit_data}>Submit</button>
</form>
        </div>
    )
}

export default Registration