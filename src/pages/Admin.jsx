// import { useState, useEffect } from "react";
// import {
//     Container,
//     Typography,
//     Button,
//     Table,
//     TableBody,
//     TableCell,
//     TableContainer,
//     TableHead,
//     TableRow,
//     Paper,
//     IconButton,
//     Dialog,
//     DialogTitle,
//     DialogContent,
//     DialogActions,
//     TextField,
//     MenuItem,
//     Alert,
//     Box,
//     Chip,
// } from "@mui/material";
// import AddIcon from "@mui/icons-material/Add";
// import { useAuth } from "../context/AuthProvider";
// import { getAllUsers, insertUser, getAllClinic } from "../services/adminServices";

// const Users = () => {
//     const { isAdmin, isDoctor, isPatient, isReceptionist } = useAuth();
//     const [users, setUsers] = useState([]);
//     const [loading, setLoading] = useState(false);
//     const [open, setOpen] = useState(false);
//     const [editingUser, setEditingUser] = useState(null);
//     const [formData, setFormData] = useState({
//         name: "",
//         email: "",
//         password: "",
//         role: "",
//         phone: ""
//     });
//     const [error, setError] = useState("");
//     const [success, setSuccess] = useState("");

//     const handleClose = () => {
//         setOpen(false);
//         setEditingUser(null);
//         setFormData({
//             name: "",
//             email: "",
//             password: "",
//             role: "",
//             phone: ""
//         });
//     };

//     const getUsers = async () => {
//         const response = await getAllUsers();
//         if (response.error) {
//             setError(response.message);
//         } else {
//             setUsers(response.data || []);
//         }
//     }

//     // const getClinic = async () => {
//     //     const response = await getAllClinic();
//     //     if (response.error) {
//     //         setError(response.message);
//     //     } else {
//     //         setUsers(response.data || []);
//     //     }
//     // }

//     useEffect(() => {
//         getUsers();

//         // getClinic();
//     }, []);

//     const handleOpen = (user = null) => {
//         if (user) {
//             setEditingUser(user);
//             setFormData({
//                 id: user.id || "",
//                 name: user.Name || "",
//                 email: user.Email || "",
//                 password: "",
//                 role: user.Role || "",
//                 phone: user.phone || "",

//             });
//         } else {
//             setEditingUser(null);
//         }
//         setOpen(true);
//         setError("");
//         setSuccess("");
//     };


//     const handleSubmit = async () => {
//         setError("");
//         setSuccess("");
//         setOpen(false);


//         const response = await insertUser(formData);
//         if (response.error) {
//             setError(response.message);
//         } else {
//             setSuccess(response.message)
//             getUsers();
//         }


//     };


//     return (
//         <Container>
//             <Box
//                 sx={{
//                     display: "flex",
//                     justifyContent: "space-between",
//                     alignItems: "center",
//                     mb: 3,
//                 }}
//             >
//                 <Typography variant="h4">Users</Typography>
//                 {isAdmin && (
//                     <Button
//                         variant="contained"
//                         startIcon={<AddIcon />}
//                         onClick={() => {
//                             handleOpen();
//                         }}
//                     >
//                         Add User
//                     </Button>
//                 )}
//             </Box>

//             {error && (
//                 <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError("")}>
//                     {error}
//                 </Alert>
//             )}
//             {success && (
//                 <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccess("")}>
//                     {success}
//                 </Alert>
//             )}

//             <TableContainer component={Paper}>
//                 <Table>
//                     <TableHead>
//                         <TableRow>
//                             <TableCell>ID</TableCell>
//                             <TableCell>Name</TableCell>
//                             <TableCell>Email</TableCell>
//                             <TableCell>Role</TableCell>
//                             <TableCell>ClinicID</TableCell>
//                         </TableRow>
//                     </TableHead>
//                     <TableBody>
//                         {users.map((user) => (
//                             <TableRow key={user.id}>
//                                 <TableCell>{user.id}</TableCell>
//                                 <TableCell>{user.name}</TableCell>
//                                 <TableCell>{user.email}</TableCell>
//                                 <TableCell>{user.role}</TableCell>
//                                 <TableCell>{user.clinicId}</TableCell>

//                             </TableRow>
//                         ))}
//                     </TableBody>
//                 </Table>
//             </TableContainer>

//             <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
//                 <DialogTitle>{editingUser ? "Edit Table" : "Add Table"}</DialogTitle>
//                 <DialogContent>
//                     <TextField
//                         fullWidth
//                         margin="normal"
//                         label="Name"
//                         type="String"
//                         value={formData.name}
//                         onChange={(e) =>
//                             setFormData({ ...formData, name: e.target.value })
//                         }
//                         required
//                     // disabled={editingTable && !isManager}
//                     />
//                     <TextField
//                         fullWidth
//                         margin="normal"
//                         label="Role"
//                         type="String"
//                         value={formData.role}
//                         onChange={(e) =>
//                             setFormData({ ...formData, role: e.target.value })
//                         }
//                     // disabled={editingTable && !isManager}
//                     />


//                 </DialogContent>
//                 <DialogActions>
//                     <Button onClick={handleClose}>Cancel</Button>
//                     <Button onClick={handleSubmit} variant="contained">
//                         {editingUser ? "Update" : "Create"}
//                     </Button>
//                 </DialogActions>
//             </Dialog>
//         </Container>
//     );
// };

// export default Users;



import { useState, useEffect } from "react";
import {
    Container, Typography, Button, Table, TableBody, TableCell,
    TableContainer, TableHead, TableRow, Paper, Dialog,
    DialogTitle, DialogContent, DialogActions, TextField, Alert, Box
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { useAuth } from "../context/AuthProvider";
import { getAllUsers, insertUser, getAllClinic } from "../services/adminServices";

const Users = () => {
    const { isAdmin } = useAuth();
    const [users, setUsers] = useState([]);
    const [clinics, setClinics] = useState([]);

    const [open, setOpen] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        role: "",
        phone: ""
    });
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const getUsers = async () => {
        const response = await getAllUsers();
        if (response.error) {
            setError(response.message);
        } else {
            setUsers(response || []);
        }
    };

    const getClinics = async () => {
        const response = await getAllClinic();
        if (response.error) {
            setError(response.message);
        } else {
            let dataArray = [];

            if (Array.isArray(response)) {
                dataArray = response;
            } 
            else if (response && typeof response === 'object' && response.id) {
                dataArray = [response]; 
            }

            setClinics(dataArray);
        }
    };

    useEffect(() => {
        getUsers();
        getClinics();
    }, []);

    const handleOpen = (user = null) => {
        if (user) {
            setEditingUser(user);
            setFormData({
                name: user.name || "",
                email: user.email || "",
                password: "",
                role: user.role || "",
                phone: user.phone || "",
            });
        } else {
            setEditingUser(null);
            setFormData({ name: "", email: "", password: "", role: "", phone: "" });
        }
        setOpen(true);
        setError("");
        setSuccess("");
    };

    const handleClose = () => {
        setOpen(false);
        setEditingUser(null);
    };

    const handleSubmit = async () => {
        setError("");
        setSuccess("");

        const response = await insertUser(formData);

        if (response.error) {
            setError(response.message);
        } else {
            setSuccess(response.message);
            getUsers();
            setOpen(false);
        }
    };

    return (
        <Container sx={{ mt: 4 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
                <Typography variant="h4">Users Management</Typography>
                {(
                    <Button variant="contained" startIcon={<AddIcon />} onClick={() => handleOpen()}>
                        Add User
                    </Button>
                )}
            </Box>

            {error && <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError("")}>{error}</Alert>}
            {success && <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccess("")}>{success}</Alert>}

            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>ID</TableCell>
                            <TableCell>Name</TableCell>
                            <TableCell>Email</TableCell>
                            <TableCell>Role</TableCell>
                            <TableCell>Clinic ID</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {users.map((user) => (
                            <TableRow key={user.id}>
                                <TableCell>{user.id}</TableCell>
                                <TableCell>{user.name}</TableCell>
                                <TableCell>{user.email}</TableCell>
                                <TableCell>{user.role}</TableCell>
                                <TableCell>{user.clinicId || "—"}</TableCell>

                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

        

            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3, mt:5 }}>
                <Typography variant="h4">Clinic Management</Typography>
            </Box>

            {error && <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError("")}>{error}</Alert>}
            {success && <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccess("")}>{success}</Alert>}

            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>ID</TableCell>
                            <TableCell>Name</TableCell>
                            <TableCell>Code</TableCell>
                            <TableCell>CreatedAt</TableCell>
                            <TableCell>UserCount</TableCell>
                            <TableCell>appointmentCount</TableCell>
                            <TableCell>queueCount</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {clinics.map((clinic) => (
                            <TableRow key={clinic.id}>
                                <TableCell>{clinic.id}</TableCell>
                                <TableCell>{clinic.name}</TableCell>
                                <TableCell>{clinic.createdAt}</TableCell>
                                <TableCell>{clinic.userCount}</TableCell>
                                <TableCell>{clinic.appointmentCount}</TableCell>
                                <TableCell>{clinic.queueCount}</TableCell>

                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
                
            <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
                <DialogTitle>{editingUser ? "Edit User" : "Add New User"}</DialogTitle>
                <DialogContent>
                    <TextField
                        fullWidth margin="normal" label="Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                    />
                    <TextField
                        fullWidth margin="normal" label="Email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                    />
                    {!editingUser && (
                        <TextField
                            fullWidth margin="normal" label="Password"
                            type="password"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            required
                        />
                    )}
                    <TextField
                        fullWidth margin="normal" label="Role"
                        select
                        SelectProps={{ native: true }}
                        value={formData.role}
                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    >
                        <option value="">Select Role</option>
                        <option value="patient">Patient</option>
                        <option value="doctor">Doctor</option>
                        <option value="receptionist">Receptionist</option>
                        <option value="admin">Admin</option>
                    </TextField>
                    <TextField
                        fullWidth margin="normal" label="Phone"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>Cancel</Button>
                    <Button onClick={handleSubmit} variant="contained" color="primary">
                        {editingUser ? "Update" : "Create User"}
                    </Button>
                </DialogActions>
            </Dialog>
        </Container>
    );
};

export default Users;

