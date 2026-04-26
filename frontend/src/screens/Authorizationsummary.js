import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Typography, Button } from '@mui/material';

import { ThemeProvider } from '@mui/material';
import theme from '../components/Theme';
import TableDynamicwithFilters from '../components/TabledynamicwithFilters';
import BasicCard from '../components/Card';

const AuthorizationPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate(); // Hook to navigate programmatically

  const username = localStorage.getItem('username'); // 👈 get username


  useEffect(() => {
     fetch('http://127.0.0.1:8000/auth/read/', {
      method: 'GET',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${localStorage.getItem('access_token')}`, // 👈 add this
      },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then((data) => {
        console.log(data);
        setData(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error);
        setLoading(false);
      });
  }, []);

  const handleRowClick = (row) => {
    navigate(`/bills-summary/${row.uid}`); // Navigate to the corresponding page
  };


  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <ThemeProvider theme={theme}>
    <div style={{ margin: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
  <Typography variant="h6">Authorization Summary</Typography>

  <Typography variant="body2">
            Welcome, <strong>{username}</strong>
          </Typography>

  <Button 
    variant="contained" 
    size="small"
    onClick={() => {
      // call refresh API
      fetch('http://127.0.0.1:8000/auth/refresh/')
        .then(() => window.location.reload()); // simple reload
    }}
  >
    Refresh
  </Button>
 
 
</div>
            <div>
        <Typography variant="body1">
          {/* This page will give you the Summary of Authorizations approved and available in UAPI Account */}
        </Typography>
        <Typography variant="body2" style={{ marginTop: '5px', color: 'gray' }}>
          Last refreshed: {new Date(data.timestamp).toLocaleString()}
        </Typography>
      </div>
      {/* <div style={{ display: 'flex', gap: '20px' }}>
          <BasicCard title="Number of Customers" value={data.customer_count} />
          <BasicCard title="Number of Electric Meters" value={data.electric_meter_count} />
          <BasicCard title="Number of Gas Meters" value={data.gas_meter_count} />
        </div> */}
      {data && (
        <div>
          {data.serialized_data && (
            <TableDynamicwithFilters data={data.serialized_data} onRowClick={handleRowClick} />
          )}
        </div>
      )}
    </div>
    // </ThemeProvider>
  );
};

export default AuthorizationPage;
