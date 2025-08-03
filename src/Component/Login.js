import react from "react";
import { useState } from "react"; 

const Login = () => {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    async function submit() 
    {

      const formData = new FormData();
  formData.append("Email", email);
  formData.append("Password", password);

         const response = await fetch('http://localhost:5000/login', {
      method: 'POST',
      body: formData
    });

    const data = await response.json();
    console.log('Response:', data);
    alert('Submitted!');
    }
    return (
        <div>
            <form>
  <div className="form-group">
    <label for="exampleInputEmail1">Email address</label>
    <input type="text" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" onChange={(e) => {setEmail(e.target.value)}}/>
  </div>
  <div className="form-group">
    <label for="exampleInputPassword1">Password</label>
    <input type="password" className="form-control" id="exampleInputPassword1" onChange={(e) => {setPassword(e.target.value)}}/>
  </div>
  <button type="Button" className="btn btn-primary" onClick={submit}>Submit</button>
</form>
        </div>
    )
}

export default Login