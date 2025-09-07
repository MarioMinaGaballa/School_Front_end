"use client";

import { useState, useEffect } from "react";
import {
  Container,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
  Box,
} from "@mui/material";

export default function Report2Page() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState("");
  const [reportData, setReportData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    async function fetchStudents() {
      try {
        const response = await fetch("http://localhost:5000/api/students/", {
          cache: "no-store",
        });
        const data = await response.json();
        setStudents(data);
      } catch (error) {
        console.error("Failed to fetch students:", error);
      }
    }
    fetchStudents();
  }, []);

  const handleStudentChange = async (event) => {
    const studentId = event.target.value;
    setSelectedStudent(studentId);

    if (studentId) {
      setIsLoading(true);
      setReportData(null);
      try {
        const response = await fetch(
          `http://localhost:5000/api/reports/report_2`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            // 3. Add the body with the student's ID
            body: JSON.stringify({ id: studentId }),
          }
        );
        const data = await response.json();
        setReportData(data);
      } catch (error) {
        console.error("Failed to fetch report:", error);
      } finally {
        setIsLoading(false);
      }
    } else {
      setReportData(null);
    }
  };

  return (
    <Container sx={{ paddingY: 4 }}>
      <Typography variant="h4" >
        Student's Teachers
      </Typography>

      <FormControl fullWidth sx={{ marginBottom: 4 }}>
        <InputLabel id="student-select-label">Select a student</InputLabel>
        <Select
          labelId="student-select-label"
          value={selectedStudent}
          label="Select a student"
          onChange={handleStudentChange}
        >
          <MenuItem value="">
            <em>-- None --</em>
          </MenuItem>
          {students.map((student) => (
            <MenuItem key={student.student_id} value={student.student_id}>
              {student.first_name} {student.last_name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {isLoading && (
        <Box sx={{ display: "flex", justifyContent: "center", marginY: 4 }}>
          <CircularProgress />
        </Box>
      )}

      {reportData && reportData.length > 0 && (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Teacher Name</TableCell>
                <TableCell>Subject</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {reportData.map((row, index) => (
                <TableRow key={index}>
                  <TableCell>{`${row.first_name} ${row.last_name}`}</TableCell>
                  <TableCell>{row.subject_name}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {reportData && reportData.length === 0 && !isLoading && (
        <Typography>No teachers are registered for this student.</Typography>
      )}
    </Container>
  );
}