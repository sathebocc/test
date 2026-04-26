import React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

function StaticTable({ data, linkHeader }) {
  // Determine table headers from the first object's keys
  const tableHeaders = data.length > 0 ? Object.keys(data[0]) : [];

  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            {tableHeaders.map((header) => (
              <TableCell
                key={header}
                sx={{
                  border: '1px solid lightgrey',
                  fontWeight: 'bold',
                  whiteSpace: 'nowrap',
                  margin: '1px',
                  padding: '8px', // Adjust padding
                  fontSize: '14px',
                }}
              >
                {/* Capitalize headers for better readability */}
                {header.charAt(0).toUpperCase() + header.slice(1)}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((row, rowIndex) => (
            <TableRow key={rowIndex}>
              {tableHeaders.map((header) => (
                <TableCell
                  key={header}
                  sx={{
                    border: '1px solid lightgrey',
                    whiteSpace: 'nowrap',
                    margin: '1px',
                    padding: '8px', // Adjust padding
                    fontSize : '12px'
                  }}
                >
                  {/* Check if the header matches the linkHeader and render as <a> */}
                  {header === linkHeader ? (
                    <a href={row[header]} target="_blank" rel="noopener noreferrer">
                      {row[header] ? 'Download Link' : 'No Link'} {/* Customize link text */}
                    </a>
                  ) : (
                    row[header] // Render regular text
                  )}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default StaticTable;
