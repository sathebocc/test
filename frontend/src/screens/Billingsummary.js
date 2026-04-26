import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, NavLink } from 'react-router-dom';
import BasicCard from '../components/Card';
import TableDynamicwithFilters from '../components/TabledynamicwithFilters';
import { Typography } from '@mui/material';
import { Box } from '@mui/material';


function BillsSummary() {
  const { uid } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/bills/bill-detail/${uid}/`)
      .then(res => res.json())
      .then(result => {
        console.log(result);
        setData(result);
      });
  }, [uid]);

  const handleRowClick = (row) => {
    // navigate(`/meter-summary/${row.meter_uid}`);
    navigate(`/bills-summary/${uid}/meter-summary/${row.meter_uid}`);
  };

  return (
    <div>

      {/* ✅ Back Link */}
      <Box mb = {3}>
      <NavLink to="/" style={{ textDecoration: 'none' }}>
        <Typography sx={{ cursor: 'pointer', color: 'blue', mb: 1 }}>
          ← Back
        </Typography>
      </NavLink>
      </Box>

      <Typography>Authorization UID: {uid}</Typography>

      {data && (
        <>
          {/* Cards */}
          <div style={{ display: 'flex', gap: '20px' }}>
            {/* <BasicCard title="Number of Electric Meters" value={data.electric_meter_count} />
            <BasicCard title="Number of Gas Meters" value={data.gas_meter_count} /> */}
          </div>

          {/* Table */}
          {data.serialized_data && (
            <div style={{ marginTop: '20px' }}>
              <TableDynamicwithFilters
                data={data.serialized_data}
                onRowClick={handleRowClick}
              />
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default BillsSummary;