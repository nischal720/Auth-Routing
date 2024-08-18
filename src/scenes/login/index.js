import * as React from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import { Avatar, Button, Link, TextField, Typography } from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import LocationCityIcon from '@mui/icons-material/LocationCity';
import { toast } from 'react-toastify';
import { loginUser } from '../../service/user-service';


const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();

        console.log(loginDetail)

        loginUser(loginDetail).then((jwtTokenData)=>{
            console.log(jwtTokenData)
            toast.success("Login success")
            navigate('/dashboard'); 
        }).catch(error=>{
            console.log(error)
            toast.error("Wrong Credentials")
            console.log("response",error.response.status)
        })

        // Simulate login
        const token = 'fake-jwt-token'; // Replace with actual login logic
        localStorage.setItem('token', token);

        // navigate('/dashboard'); 
    };

    const [loginDetail, setLoginDetail] = useState({
        email:'',
        password:''
    })

    const handleChange=(event, field)=>{
       let actualValue = event.target.value 
       setLoginDetail({
        ...loginDetail,
        [field]:actualValue
       })
    }

    const paperStyle = {
        padding: 20,
        height: 'auto',
        width: 400,
        margin: "20px auto",
        backgroundColor: '#E6F4F1',
        borderRadius: '12px',
        boxShadow: '0px 0px 8px rgba(0, 0, 0, 0.25)'
    };
    const avatarStyle = { backgroundColor: '#D9D9D9' };
    const btnstyle = { backgroundColor: '#1B6DA1', margin: '12px 0' };
    const logoStyle = { backgroundColor: '#D9D9D9', margin: '10px 0', width: 70, height: 70 };

    return (
        <Grid container justifyContent="center" alignItems="center" style={{ minHeight: '100vh', backgroundColor: '#F5F5F5' }}>
            <Grid item>
                <Grid align='center'>
                    <Avatar style={logoStyle}><LocationCityIcon style={{ color: '#002A57', width: 56, height: 56 }} /></Avatar>
                    <h2>mBank Technology</h2>
                </Grid>

                <Paper elevation={12} style={paperStyle}>
                    <Grid align='center'>
                        <Avatar style={avatarStyle}><LockOutlinedIcon style={{ color: '#002A57' }} /></Avatar>
                        <h2>Login</h2>
                    </Grid>
                    <form onSubmit={handleLogin}>
                        <TextField
                            label="Email"
                            variant="outlined"
                            placeholder='Enter Your Email'
                            type='email'
                            fullWidth
                            required
                            margin="normal"
                            value={loginDetail.email}
                            onChange={(e) => handleChange(e, 'email')}
                        />
                        <TextField
                            label="Password"
                            variant="outlined"
                            placeholder='Enter Your Password'
                            type='password'
                            fullWidth
                            required
                            margin="normal"
                            value={loginDetail.password}
                            onChange={(e) => handleChange(e, 'password')}
                        />
                        <FormControlLabel
                            control={<Checkbox checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} />}
                            label="Remember Me"
                            style={{ marginBottom: '12px' }}
                        />
                        <Button style={btnstyle} type='submit' color='primary' variant="contained" fullWidth>Login</Button>
                        <Typography align="center" style={{ marginTop: '10px' }}>
                            <Link href="#">
                                Forgot Password?
                            </Link>
                        </Typography>
                        <Typography align="center" style={{ marginTop: '10px' }}>
                            Don't have an account?
                            <Link href="#">
                                Sign Up Here.
                            </Link>
                        </Typography>
                    </form>
                </Paper>
            </Grid>
        </Grid>
    );
}

export default Login;