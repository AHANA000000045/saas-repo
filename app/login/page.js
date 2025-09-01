"use client"

import { Container, Grid, TextField, Button, Link, Typography, Box, Snackbar, Alert, IconButton, InputAdornment } from "@mui/material"
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import { useState } from "react"
import { signIn } from "next-auth/react"

const LoginPage = () => {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [openSnackbar, setOpenSnackBar] = useState(false)
    const [snackbarMessage, setSnackBarMessage] = useState("")
    const [snackbarSeverity, setSnackBarSeverity] = useState("success")

    const handleLogin = async (e) => {
        e.preventDefault()
        if (!email || !password) {
            setSnackBarMessage("All fields are required")
            setSnackBarSeverity("error")
            setOpenSnackBar(true)
            return
        }

        try {
            const result = await signIn("credentials", {
                redirect: false,
                email,
                password
            })

            if (result.error) {
                setSnackBarMessage(result.error || "Login failed")
                setSnackBarSeverity("error")
            } else {
                setSnackBarMessage("Login successful")
                setSnackBarSeverity("success")
            }
            setOpenSnackBar(true)
        } catch (err) {
            setSnackBarMessage("Error occurred. Try again later")
            setSnackBarSeverity("error")
            setOpenSnackBar(true)
        }
    }

    const togglePasswordVisibility = () => {
        setShowPassword(prev => !prev)
    }

    const handleCloseSnackbar = () => {
        setOpenSnackBar(false)
    }

    return (
        <Container maxWidth="xxl">
            <Grid container spacing={2} alignItems="center" justifyContent="center" sx={{ minHeight: "100vh" }}>
                <Grid item size xs={12} md={6}>
                    <Box component="form" display="flex" flexDirection="column" justifyContent="center" alignItems="center"
                        sx={{ p: 3 }}
                        onSubmit={handleLogin}
                    >
                        <Typography variant="h4" gutterBottom>Login</Typography>

                        <TextField
                            label="Email"
                            fullWidth
                            type="email"
                            variant="outlined"
                            margin="normal"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            sx={{ input: { color: "white" }, '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: "blue" } } }}
                        />

                        <TextField
                            label="Password"
                            type={showPassword ? 'text' : 'password'}
                            variant="outlined"
                            margin="normal"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton onClick={togglePasswordVisibility} sx={{ color: "white" }}>
                                            {showPassword ? <VisibilityIcon /> : <VisibilityOffIcon />}
                                        </IconButton>
                                    </InputAdornment>
                                )
                            }}
                            sx={{ input: { color: "white" }, '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: "blue" } } }}
                        />

                        <Button
                            type="submit"
                            variant="contained"
                            sx={{ backgroundColor: "blue", '&:hover': { backgroundColor: "blue" }, mt: 2, width: "100%" }}
                        >
                            Login
                        </Button>

                        <Link href="/register" variant="body2" sx={{ mt: 2, color: "white" }}>
                            Don't have an account? SignUp
                        </Link>

                    </Box>
                </Grid>

                <Grid item size ={{xs:12,md:6}}>
                    <Box sx={{ height: "100vh", width: "100%", display: { xs: "none", md: "block" } }}>
                        <Box
                            component="img"
                            src="images/pos.jpg"
                            alt="login image"
                            sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
                    </Box>
                </Grid>
            </Grid>

            <Snackbar open={openSnackbar} autoHideDuration={6000} onClose={handleCloseSnackbar}>
                <Alert onClose={handleCloseSnackbar} severity={snackbarSeverity} sx={{ width: "100%" }}>
                    {snackbarMessage}
                </Alert>
            </Snackbar>
        </Container>
    )
}

export default LoginPage
