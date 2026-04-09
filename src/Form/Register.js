import { React, useState } from "react";
import '../Assets/Styles/Register.css'
import forBackground from '../Assets/Images/Mountain_Background.jpg'
import user from '../Assets/Images/user.png'
import username from '../Assets/Images/username.png'
import unlock from '../Assets/Images/unlock.png'
import { Link, useNavigate } from "react-router-dom";
import { validPassword,validNames, validUsername } from "./Regex";

const Register = () => {
    const [signupData, setSignupData] = useState({
        id: "",
        firstname: "",
        lastname: "",
        username: "",
        password: "",
        users : [],
        confirmpassword: ""
    });

    const[error, setError] = useState("");

    const navigate = useNavigate();

    const handleChange = (e) => {
        setSignupData({
            ...signupData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        const userData = JSON.parse(localStorage.getItem('Users')) || [];

        const usernameExist = userData.some((u) => signupData.username === u.username)

        if(!signupData.firstname || !signupData.lastname || !signupData.username || !signupData.password || !signupData.confirmpassword){
            setError("Fill all the details!")
        } else if(validNames.test(signupData.firstname) || validNames.test(signupData.lastname)){
            setError("Firstname or lastname is invalid!")
        } else if(validUsername.test(signupData.username)){
            setError("Username is invalid!")
        } else if(!validPassword.test(signupData.password)){
            setError("Password is invalid")
        } else if (signupData.password !== signupData.confirmpassword) {
            setError('Enter the correct password')
        } else if (usernameExist) {
            setError('Username already exist')
        } else{
            const generateId = Date.now().toString();
            const newUser = {
            id: generateId,
            firstname: signupData?.firstname.trim(),
            lastname: signupData.lastname.trim(),
            username: signupData.username.trim(),
            password: signupData.password,
            users : []
            }
            userData.push(newUser)
            localStorage.setItem('Users', JSON.stringify(userData))
            navigate('/')
            }
    }

    console.log("LINE66", signupData);
    
    return (
        <div style={{ backgroundImage: `url(${forBackground})` }} className="background">
            <div className="centerAlignment">
                <div className="container1">
                    <h1 className="bottomSpace"><b>Sign up</b></h1>
                    <form onSubmit={handleSubmit} className="formData formBottomspace">

                        <div className="icon">
                            <img src={user} className='firstnameIcon iconSize' alt='firstnameIcon' /> <input type="text" name="firstname" value={signupData.firstname} className="signupInp" placeholder="First Name" onChange={handleChange} />
                        </div>
                        <div className="icon">
                            <img src={user} className='lastnameIcon iconSize' alt='lastnameIcon' /> <input type="text" name="lastname" value={signupData.lastname} className="signupInp" placeholder="Last Name" onChange={handleChange} />
                        </div>
                        <div className="icon">
                            <img src={username} className='usernameIcon iconSize' alt='usernameIcon' /> <input type="text" name="username" value={signupData.username} className="signupInp" placeholder="Username" onChange={handleChange} />
                        </div>
                        <div className="icon">
                            <img src={unlock} className='passwordIcon iconSize' alt='passwordIcon' /> <input type="password" name="password" value={signupData.password} className="signupInp" placeholder="Password" onChange={handleChange} />
                        </div>
                        <div className="icon">
                            <img src={unlock} className='confirmpasswordIcon iconSize' alt='confirmpasswordIcon' /> <input type="password" name="confirmpassword" value={signupData.confirmpassword} className="signupInp" placeholder="Confirm password" onChange={handleChange} />
                        </div>
                        <div style={{color:"red",fontSize:"13px",width:'10em'}} className="errorMsg">{error}</div>
                        <button type="submit" className="signupButton">Register</button>

                    </form>
                    <p className="loginLink">Already have an account ? <Link to="/">login</Link></p>
                </div>
            </div>
        </div>
    )
}

export default Register;