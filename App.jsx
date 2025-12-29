import { useState } from 'react'
import { FaEye } from "react-icons/fa";
import './App.css'

function App() {
  const [name, setName] = useState("")
  const [username, setUserName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [birth, setBirth] = useState("")
  const [address, setAddress] = useState("")
  const [salary, setSalary] = useState("")
  const [password, setPassword] = useState("")
  const [conpassword, setConPassword] = useState("")
  const [gender, setGender] = useState("")


  const formSubmit = (evt) => {
    evt.preventDefault();

  }


  return (
    <div>

      <main className="container">
        <h1>Registraion</h1>

        <form className="form" onSubmit={(evt) => {
          formSubmit(evt)
        }}>

          <div className="full-name disflex">
            <label htmlFor="full-name">Full Name</label>
            <input id="full-name" type="text" value={name} placeholder="Enter your name" onChange={(evt) => {
              setName(evt.target.value);
            }} />
            <p id="err-full-name"></p>
          </div>

          <div className="username disflex">
            <label htmlFor="username">Username</label>
            <input id="username" type="text" value={username} placeholder="Enter your username" onChange={(evt) => {
              setUserName(evt.target.value);
            }} />
            <p className="errUserName"></p>
          </div>

          <div className="email disflex">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" value={email} placeholder="Enter your email" onChange={(evt) => {
              setEmail(evt.target.value);
            }} />
            <p className="errEmail"></p>
          </div>

          <div className="phone-number disflex">
            <label htmlFor="phoneNumber">Phone Number</label>
            <input id="phoneNumber" type="text" value={phone} placeholder="Enter your number" onChange={(evt) => {
              setPhone(evt.target.value);
            }} />
            <p className="errPhoneNo"></p>
          </div>

          <div className="age disflex">
            <label htmlFor="date-of-birth">Date of Birth</label>
            <input id="date-of-birth" value={birth} type="date" onChange={(evt) => {
              setBirth(evt.target.value);
            }} />
            <p className="errDOB"></p>
          </div>

          <div className="emp-address disflex">
            <label htmlFor="emp-address">Employee Address</label>
            <input id="emp-address" type="text" value={address} placeholder="Enter employee address" onChange={(evt) => {
              setAddress(evt.target.value);
            }} />
            <p className="errempAddress"></p>
          </div>

          <div className="emp-salary disflex">
            <label htmlFor="emp-salary">Employee Salary</label>
            <input id="emp-salary" type="text" value={salary} placeholder="Enter employee salary" onChange={(evt) => {
              setSalary(evt.target.value);
            }} />
            <p className="errempSalary"></p>
          </div>

          <div className="password disflex">
            <label htmlFor="password">Password</label>
            <input id="password" type="password" value={password} placeholder="Enter your password" onChange={(evt) => {
              setPassword(evt.target.value);
            }} />
            <FaEye className='fa-eye' />
            <p className="errPassword"></p>
          </div>

          <div className="conf-password disflex">
            <label htmlFor="conf-password">Confirm Password</label>
            <input id="conf-password" type="password" value={conpassword} placeholder="Confirm your password" onChange={(evt) => {
              setConPassword(evt.target.value);
            }} />
            <FaEye className='fa-eye' />
            <p className="errCnfPassword"></p>
          </div>

          <div className="gender-section">
            <label htmlFor='' className="title">Gender</label>

            <div className="options">
              <label htmlFor='male'>
                <input id='male' type="radio" name="gender" value="male" checked={gender === "male"} onChange={(evt) => {
                  setGender(evt.target.value);
                }} />
                Male
              </label>

              <label htmlFor='female'>
                <input id='female' type="radio" name="gender" value="female" checked={gender === "female"} onChange={(evt) => {
                  setGender(evt.target.value);
                }} />
                Female
              </label>

              <label htmlFor='gender'>
                <input id='gender' type="radio" name="gender" value="prefer-not" checked={gender === "prefer-not"} onChange={(evt) => {
                  setGender(evt.target.value);
                }} />
                Prefer not to say
              </label>
              <p className="errGenderMsg"></p>

            </div>
          </div>

          <div className="register">
            <button className="btnRegister">Register</button>
          </div>

        </form>

      </main>

    </div>

  )
}

export default App
