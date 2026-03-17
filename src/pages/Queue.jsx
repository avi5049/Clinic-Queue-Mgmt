import { useState, useEffect } from "react";
import {
  Container, Typography, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, MenuItem, Select, FormControl,
  Box, Alert, CircularProgress, Chip
} from "@mui/material";
import { getDailyQueue, updateQueueStatus } from "../services/queueServices";

const Queue = () => {
  const [queue, setQueue] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchQueue = async () => {
    const res = await getDailyQueue();
    if (res.error) setError(res.message);
    else setQueue(res.data);
    setLoading(false);
  };

  const handleStatusChange = async (id, newStatus) => {
    const res = await updateQueueStatus(id, newStatus);
    if (res.error) {
      setError(res.message);
    } else {
      setQueue(prev => prev.map(item =>
        item.id === id ? { ...item, status: newStatus } : item
      ));
    }
  };

  useEffect(() => {
     fetchQueue(); 
  }, []);

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}><CircularProgress /></Box>;

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>Daily Queue</Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError("")}>{error}</Alert>}

      <TableContainer component={Paper}>
        <Table>
          <TableHead sx={{ bgcolor: "#f5f5f5" }}>
            <TableRow>
              <TableCell><b>Token</b></TableCell>
              <TableCell><b>Patient Name</b></TableCell>
              <TableCell><b>Phone</b></TableCell>
              <TableCell><b>Current Status</b></TableCell>
              <TableCell><b>Update Status</b></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {queue.map((item, index) => (
              <TableRow key={item.id}>
                <TableCell>#{index + 1}</TableCell>
                <TableCell>{item.patientName || "Unknown"}</TableCell>
                <TableCell>{item.phone || "—"}</TableCell>
                <TableCell>
                  <Chip
                    label={item.status}
                    size="small"
                    color={item.status === "In Progress" ? "primary" : "default"}
                  />
                </TableCell>
                <TableCell>
                  <FormControl size="small" sx={{ minWidth: 150 }}>
                    <Select
                      value={item.status}
                      onChange={(e) => handleStatusChange(item.id, e.target.value)}
                    >
                      <MenuItem value="Waiting">Waiting</MenuItem>
                      <MenuItem value="In Progress">In Progress</MenuItem>
                      <MenuItem value="Completed">Completed</MenuItem>
                      <MenuItem value="Cancelled">Cancelled</MenuItem>
                    </Select>
                  </FormControl>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
};

export default Queue;