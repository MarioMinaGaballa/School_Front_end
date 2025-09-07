"use client";

import { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';
import Alert from '@mui/material/Alert';
import { DataGrid } from '@mui/x-data-grid';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';


// ##  العودة لتعريف الأعمدة الأصلي الذي تريده ##
// تأكد أن الـ API يرسل البيانات بنفس أسماء الـ field هذه
const columns = [
    { field: 'first_name_student', headerName: 'First Name (Student)', width: 180 },
    { field: 'last_name_student', headerName: 'Last Name (Student)', width: 180 },
    { field: 'first_name_teacher', headerName: 'First Name (Teacher)', width: 180 },
    { field: 'last_name_teacher', headerName: 'Last Name (Teacher)', width: 180 },
];

// قائمة الترتيب
const sortOptions = [
    { value: 't.first_name', label: 'Teacher First Name' },
    { value: 't.last_name', label: 'Teacher Last Name' },
    { value: 's.first_name', label: 'Student First Name' },
    { value: 's.last_name', label: 'Student Last Name' },
];

export default function ReportViewer() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [sortBy, setSortBy] = useState('t.first_name'); 

    const handleFetchReport = async () => {
        setLoading(true);
        setError(null);
        setData(null);

        try {
            const apiUrl = 'http://localhost:5000/api/reports/report_3';
            const requestBody = { orderby: sortBy };

            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(requestBody),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }

            const result = await response.json();
            
            const dataWithIds = result.map((row, index) => ({
                ...row,
                id: index,
            }));
            
            setData(dataWithIds);

        } catch (err) {
            setError(err.message);
            console.error("Failed to fetch report:", err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card sx={{ minWidth: 275, mt: 4 }}>
            <CardContent>
                <Typography variant="h5" component="div" gutterBottom>
                    Show Report
                </Typography>
                
                <FormControl fullWidth sx={{ my: 2 }}>
                    <InputLabel id="sort-by-label">Sort By</InputLabel>
                    <Select
                        labelId="sort-by-label"
                        value={sortBy}
                        label="Sort By"
                        onChange={(e) => setSortBy(e.target.value)}
                    >
                        {sortOptions.map((option) => (
                            <MenuItem key={option.value} value={option.value}>
                                {option.label}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>

                <Box>
                    <Button 
                        variant="contained" 
                        onClick={handleFetchReport}
                        disabled={loading}
                    >
                        {loading ? 'Loading...' : 'Show'}
                    </Button>
                </Box>

                {loading && (
                    <Box sx={{ display: 'flex', justifyContent: 'center', my: 2 }}>
                        <CircularProgress />
                    </Box>
                )}

                {error && (
                    <Alert severity="error" sx={{ my: 2 }}>
                        Error: {error}
                    </Alert>
                )}

                {data && (
                    <Box sx={{ height: 400, width: '100%', mt: 3 }}>
                        <DataGrid
                            rows={data}
                            columns={columns}
                            pageSizeOptions={[5, 10, 20]}
                            initialState={{
                                pagination: {
                                    paginationModel: {
                                        pageSize: 5,
                                    },
                                },
                            }}
                            checkboxSelection
                            disableRowSelectionOnClick
                        />
                    </Box>
                )}
            </CardContent>
        </Card>
    );
}