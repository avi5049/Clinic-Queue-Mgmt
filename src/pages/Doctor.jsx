import { useState, useEffect } from "react";
import { 
    Container, Typography, Table, TableBody, TableCell, 
    TableContainer, TableHead, TableRow, Paper, Chip, 
    Button, Box, Alert, IconButton, Tooltip 
} from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import RefreshIcon from "@mui/icons-material/Refresh";
import { getTodayQueue } from "../services/doctorServices";

const DoctorQueue = () => {
    const [queue, setQueue] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const fetchQueue = async () => {
        setLoading(true);
        const res = await getTodayQueue();
        if (res.error) {
            setError(res.message);
        } else {
            setQueue(res.data);
            setError("");
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchQueue();
    }, []);

    return (
        <Container sx={{ mt: 4 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
                <Box>
                    <Typography variant="h4">Queue</Typography>
                </Box>
                <Button 
                    startIcon={<RefreshIcon />} 
                    onClick={fetchQueue} 
                    disabled={loading}
                >
                    Refresh
                </Button>
            </Box>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <TableContainer component={Paper} elevation={3}>
                <Table>
                    <TableHead sx={{ bgcolor: "#1976d2" }}>
                        <TableRow>
                            <TableCell sx={{ color: "white" }}>Token No.</TableCell>
                            <TableCell sx={{ color: "white" }}>Patient Name</TableCell>
                            <TableCell sx={{ color: "white" }}>Time Slot</TableCell>
                            <TableCell sx={{ color: "white" }}>Status</TableCell>
                            <TableCell align="right" sx={{ color: "white" }}>Action</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {queue.length > 0 ? queue.map((patient, index) => (
                            <TableRow key={patient.id} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                                <TableCell><strong>#{index + 1}</strong></TableCell>
                                <TableCell>{patient.patientName || patient.name}</TableCell>
                                <TableCell>{patient.time || "Scheduled"}</TableCell>
                                <TableCell>
                                    <Chip 
                                        label={patient.status || "Waiting"} 
                                        color={patient.status === "In Progress" ? "primary" : "default"}
                                        variant={patient.status === "In Progress" ? "filled" : "outlined"}
                                        size="small"
                                    />
                                </TableCell>
                                <TableCell align="right">
                                    <Tooltip title="Start Consultation">
                                        <IconButton color="primary" onClick={() => console.log("Starting session for", patient.id)}>
                                            <PlayArrowIcon />
                                        </IconButton>
                                    </Tooltip>
                                </TableCell>
                            </TableRow>
                        )) : (
                            <TableRow>
                                <TableCell colSpan={5} align="center" sx={{ py: 3 }}>
                                    <Typography color="text.secondary">No patients in queue for today.</Typography>
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Container>
    );
};

export default DoctorQueue;