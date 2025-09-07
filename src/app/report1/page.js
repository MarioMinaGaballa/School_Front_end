"use client";

import { useState, useEffect } from "react";
import {
  Container,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemText,
  CircularProgress,
  Box,
} from "@mui/material";

export default function Report1Page() {
  const [teachers, setTeachers] = useState([]);
  const [selectedTeacher, setSelectedTeacher] = useState("");
  const [reportData, setReportData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    async function fetchTeachers() {
      try {
        const response = await fetch("http://localhost:5000/api/teachers/", {
          cache: "no-store",
        });
        const data = await response.json();
        console.log("Teachers in state:", data);
        setTeachers(data);
      } catch (error) {
        console.error("Failed to fetch teachers:", error);
      }
    }
    fetchTeachers();
  }, []);

  const handleTeacherChange = async (event) => {
    const teacherId = event.target.value;
    setSelectedTeacher(teacherId);

    if (teacherId) {
      setIsLoading(true);
      setReportData(null);
      try {
        const response = await fetch(
          `http://localhost:5000/api/reports/report_1`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ id: teacherId }),
          }
        );
        const flatData = await response.json();

        const groupedBySubject = {};

        flatData.forEach((item) => {
          if (!groupedBySubject[item.subject_name]) {
            groupedBySubject[item.subject_name] = {
              subject_name: item.subject_name,
              students: [],
            };
          }
          groupedBySubject[item.subject_name].students.push({
            first_name: item.student_first_name,
            last_name: item.student_last_name,
          });
        });

        const finalGroupedData = Object.values(groupedBySubject);

        setReportData(finalGroupedData);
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
      <Typography variant="h4">
      Teacher's Subjects and Students
      </Typography>

      <FormControl fullWidth sx={{ marginBottom: 4 }}>
        <InputLabel id="teacher-select-label">Select a teacher</InputLabel>
        <Select
          labelId="teacher-select-label"
          value={selectedTeacher}
          label="Select a teacher"
          onChange={handleTeacherChange}
        >
          <MenuItem value="">
            <em>-- None --</em>
          </MenuItem>
          {teachers.length === 0 ? (
            <MenuItem disabled>
              <em>No teachers available</em>
            </MenuItem>
          ) : (
            teachers.map((teacher) => (
              <MenuItem key={teacher.teacher_id} value={teacher.teacher_id}>
                {teacher.first_name} {teacher.last_name} ({teacher.email})
              </MenuItem>
            ))
          )}
        </Select>
      </FormControl>

      {isLoading && (
        <Box sx={{ display: "flex", justifyContent: "center", marginY: 4 }}>
          <CircularProgress />
        </Box>
      )}

      {reportData && reportData.length > 0 && (
        <Box>
          {reportData.map((subject, index) => (
            <Card key={index} sx={{ marginBottom: 2 }}>
              <CardContent>
                <Typography variant="h6" component="h2">
                  {subject.subject_name}
                </Typography>
                <List dense>
                  {subject.students.map((student, studentIndex) => (
                    <ListItem key={studentIndex}>
                      <ListItemText
                        primary={`${student.first_name} ${student.last_name}`}
                      />
                    </ListItem>
                  ))}
                </List>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}

      {reportData && reportData.length === 0 && !isLoading && (
        <Typography>No subjects or students for this teacher.</Typography>
      )}
    </Container>
  );
}
