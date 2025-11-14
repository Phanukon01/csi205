
import { useRef } from 'react';
import { verifyUser } from '../data/user'

import Form from 'react-bootstrap/Form';


const Login = ({ setToken, setRole }) => {

    const userRef = useRef();
    const passRef = useRef();

    return (
        <div >
            <div className='text-center  border p-3 rounded shadow-lg' style={{ width: '40vh', marginTop: '70px' , marginLeft: 'auto', marginRight: 'auto' }}>

                <Form.Label htmlFor="inputPassword5">Username</Form.Label>
                <Form.Control
                    type="text"
                    id="inputUsername"
                    aria-describedby="usernameHelpBlock"
                    placeholder='user'
                    className='text-center '
                    ref={userRef}
                />
                <Form.Label htmlFor="inputPassword5">Password</Form.Label>
                <Form.Control
                    type="password"
                    id="inputPassword"
                    aria-describedby="passwordHelpBlock"
                    placeholder='pass'
                    className='text-center '
                    ref={passRef}
                />
                <button className="btn btn-success m-2" onClick={() => {
                    const user = userRef.current.value.trim();
                    const pass = passRef.current.value.trim();
                    userRef.current.value = ''
                    passRef.current.value = ''
                    const usetInfo = verifyUser(user, pass)
                    if (usetInfo === null) {
                        alert('Wrong username or password')
                        userRef.current.focus()
                    } else {
                        setToken(usetInfo.token)
                        setRole(usetInfo.role)
                    }
                }}>Login</button>
            </div>
        </div>
    )
}

export default Login