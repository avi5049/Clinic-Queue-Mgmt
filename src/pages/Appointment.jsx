import { useState, useEffect } from "react";
import { 
    Container, Typography, Button, Table, TableBody, TableCell, 
    TableContainer, TableHead, TableRow, Paper, Dialog, 
    DialogTitle, DialogContent, DialogActions, TextField, Alert, Box, Chip 
} from "@mui/material";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import { getMyAppointments, bookAppointment, getAppointmentDetails } from "../services/appointmentServices";

const Appointments = () => {
    const [appointments, setAppointments] = useState([]);
    const [open, setOpen] = useState(false);
    const [formData, setFormData] = useState({ date: "", time: "", reason: "" });
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const fetchAppointments = async () => {
    const res = await getMyAppointments();
    console.log("Appointments API Response:", res); 

    if (res.error) {
        setError(res.message);
    } else {
        
        let dataArray = [];

        if (Array.isArray(res.data)) {
            dataArray = res.data;
        } else if (Array.isArray(res)) {
            dataArray = res;
        } else if (res.data && typeof res.data === 'object') {
            dataArray = [res.data]; 
        }

        setAppointments(dataArray);
    }
};
    useEffect(() => {
        fetchAppointments();
    }, []);

    const handleBook = async () => {
        const res = await bookAppointment(formData);
        if (res.error) {
            setError(res.message);
        } else {
            setSuccess("Appointment booked successfully!");
            fetchAppointments();
            setOpen(false);
        }
    };

    return (
        <Container sx={{ mt: 4 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
                <Typography variant="h4">My Appointments</Typography>
                <Button 
                    variant="contained" 
                    startIcon={<CalendarMonthIcon />} 
                    onClick={() => setOpen(true)}
                >
                    Book New
                </Button>
            </Box>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
            {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

            <TableContainer component={Paper}>
                <Table>
                    <TableHead sx={{ bgcolor: "#f5f5f5" }}>
                        <TableRow>
                            <TableCell>ID</TableCell>
                            <TableCell>Date</TableCell>
                            <TableCell>Time</TableCell>
                            <TableCell>Reason</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell align="right">Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {appointments.map((app) => (
                            <TableRow key={app.id}>
                                <TableCell>{app.id}</TableCell>
                                <TableCell>{app.date}</TableCell>
                                <TableCell>{app.time}</TableCell>
                                <TableCell>{app.reason}</TableCell>
                                <TableCell>
                                    <Chip 
                                        label={app.status || "Scheduled"} 
                                        color={app.status === "Completed" ? "success" : "primary"} 
                                        size="small" 
                                    />
                                </TableCell>
                                <TableCell align="right">
                                    <Button size="small">View Details</Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            <Dialog open={open} onClose={() => setOpen(false)}>
                <DialogTitle>Book Appointment</DialogTitle>
                <DialogContent>
                    <TextField 
                        fullWidth margin="normal" label="Date" type="date"
                        InputLabelProps={{ shrink: true }}
                        onChange={(e) => setFormData({...formData, date: e.target.value})}
                    />
                    <TextField 
                        fullWidth margin="normal" label="Time" type="time"
                        InputLabelProps={{ shrink: true }}
                        onChange={(e) => setFormData({...formData, time: e.target.value})}
                    />
                    <TextField 
                        fullWidth margin="normal" label="Reason for Visit" multiline rows={3}
                        onChange={(e) => setFormData({...formData, reason: e.target.value})}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpen(false)}>Cancel</Button>
                    <Button onClick={handleBook} variant="contained">Confirm Booking</Button>
                </DialogActions>
            </Dialog>
        </Container>
    );
};

export default Appointments;