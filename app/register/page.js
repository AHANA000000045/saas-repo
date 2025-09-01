"use client"

import { Container, Grid, TextField, Button, Link, Typography, Box, Snackbar, Alert, IconButton, InputAdornment, InputLabel } from "@mui/material"
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import { useState } from "react"




const RegisterPage = () => {

    const [name, setName] = useState('')

    const [email, setEmail] = useState('')

    const [phone, setPhone] = useState('')

    const [password, setPassword] = useState('')

    const [showPassword, setShowPassword] = useState(false)

    const [openSnackbar, setOpenSnackBar] = useState(false)

    const [snackbarMessage, setSnackBarMessage] = useState(" ")

    const [snackbarSeverity, setSnackBarSeverity] = useState("success")

    const handleRegister = async (e) => {
        e.preventDefault()
        if (!name || !phone || !password || !email){
            setSnackBarMessage("All fields are required")
        setSnackBarSeverity("error")
        setOpenSnackBar(true)
        return
        
   
    }
     
     
        try{
             console.log("API URL 👉", config.API);
        const response = await fetch("http//localhost:3003/api/register",{
            method:'POST',
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({name,email,password,phone})
        })


       if(response.ok){
        setSnackBarMessage("Regsitration Successful")
        setSnackBarSeverity("success")
       }

       else{

        const data=await response.json()
        setSnackBarMessage(data.err || "Registration failed")

        setSnackBarSeverity("error")

       }

        }
        catch(err){
            setSnackBarSeverity("error occurred try again later")
            setSnackBarMessage("error")
        }
}
    
    const togglePasswordVisibility = () => {
        setShowPassword((prev) => !prev)
    }


    const handleCloseSnackbar = () => {
        setOpenSnackBar(false)
    }

    return (
        <>


            <Container maxWidth="xxl">
                <Grid container spacing={2} alignItems="center" justifyContent="center" sx={{ minHeight: "100vh" }}>
                    <Grid item size ={{xs:12,md:6}}>

                        <Box component="form" display="flex" flexDirection="column"
                            justifyContent="center" alignItems="center"
                            sx={{ p: 3 }}
                            
                            
                            onSubmit={handleRegister}
                            >

                            <Typography variant="h4" gutterBottom > Register</Typography>


                            <TextField
                                label="Name"
                                fullWidth
                                variant="outlined"
                                margin="normal"
                                value={name}
                                onChange={(e) => setName(e.target.value)}


                                InputLabelProps={{
                                    style: { color: "white" }
                                }}

                                inputProps={{
                                    style:
                                    {
                                        color: "white",
                                        border: "blue"
                                    }
                                }}


                                sx={{



                                    input: { color: "white" },

                                    '& .MuiOutlinedInput-root': {
                                        '& fieldset': {
                                            borderColor: "blue",
                                        },
                                        '& : hover fieldset': {
                                            borderColor: "blue",
                                        },


                                        '& :Mui-focused fieldset': {
                                            borderColor: "blue"
                                        }

                                    }
                                }}



                            />

                            <TextField
                                label="Phone"
                                fullWidth
                                variant="outlined"
                                margin="normal"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}


                                InputLabelProps={{
                                    style: { color: "white" }
                                }}

                                inputProps={{
                                    style:
                                    {
                                        color: "white",
                                        border: "blue"
                                    }
                                }}


                                sx={{



                                    input: { color: "white" },

                                    '& .MuiOutlinedInput-root': {
                                        '& fieldset': {
                                            borderColor: "blue",
                                        },
                                        '& : hover fieldset': {
                                            borderColor: "blue",
                                        },


                                        '& :Mui-focused fieldset': {
                                            borderColor: "blue"
                                        }

                                    }
                                }}



                            />


                            <TextField
                                label="Email"
                                fullWidth
                                type="email"
                                variant="outlined"
                                margin="normal"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}


                                InputLabelProps={{
                                    style: { color: "white" }
                                }}

                                inputProps={{
                                    style:
                                    {
                                        color: "white",
                                        border: "blue"
                                    }
                                }}


                                sx={{



                                    input: { color: "white" },

                                    '& .MuiOutlinedInput-root': {
                                        '& fieldset': {
                                            borderColor: "blue",
                                        },
                                        '& : hover fieldset': {
                                            borderColor: "blue",
                                        },


                                        '& :Mui-focused fieldset': {
                                            borderColor: "blue"
                                        }

                                    }
                                }}



                            />


                            <TextField
                                label="Password"
                                type={showPassword ? 'text' : 'password'}
                                fullWidth
                                variant="outlined"
                                margin="normal"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}


                                InputLabelProps={{
                                    style: { color: "white" }
                                }}

                                InputProps={{
                                    style:
                                    {
                                        color: "white",
                                        border: "blue"
                                    },

                                    endAdornment: (

                                        <InputAdornment position="end">

                                            <IconButton

                                                onClick={togglePasswordVisibility}

                                                sx={{ color: "white" }}
                                            >


                                                {showPassword ? <VisibilityIcon /> : <VisibilityOffIcon />}



                                            </IconButton>

                                        </InputAdornment>

                                    )





                                }}


                                sx={{



                                    input: { color: "white" },

                                    '& .MuiOutlinedInput-root': {
                                        '& fieldset': {
                                            borderColor: "blue",
                                        },
                                        '& : hover fieldset': {
                                            borderColor: "blue",
                                        },


                                        '& :Mui-focused fieldset': {
                                            borderColor: "blue"
                                        },

                                    }
                                }}

                            />


                            <Button
                                type="submit"
                                variant="contained"
                                sx={{

                                    backgroundColor: "blue",

                                    '&:hover': {
                                        backgroundColor: "blue"
                                    },

                                    mt: 2,
                                    width: "100%"

                                }}


                            >

                                Submit


                            </Button>

                            <Link

                                href="/login"
                                variant="body2"
                                sx={{ mt: 2, color: "white" }}
                            >

                                Already have an account? Log in


                            </Link>


                        </Box>

                    </Grid>
                    <Grid

                        item size={{xs:12,md:6}}

                    >
                        <Box

                            sx={{

                                height: "100vh",
                                width: "100%",
                                display: {
                                    xs: "none", md: "block"
                                }


                            }}
                        >


                            <Box

                             component="img"
                                src="images/pos.jpg"
                                alt="register image"

                                sx={{

                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover"
                                }}

                            />

                        </Box>
                    </Grid>

                </Grid>

                <Snackbar

                    open={openSnackbar}
                    autoHideDuration={6000}
                    onClose={handleCloseSnackbar}

                >
                    <Alert
                        onClose={handleCloseSnackbar}
                        severity={snackbarSeverity}
                        sx={{ width: "100%" }}

                    >

                        {snackbarMessage}
                    </Alert>
                </Snackbar>

            </Container>

        </>
    )
}

export default RegisterPage