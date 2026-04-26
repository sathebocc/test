import React, { useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";

function TableDynamicwithFilters({ data, onRowClick }) {
  // Determine table headers from the first object's keys
  const tableHeaders = data.length > 0 ? Object.keys(data[0]) : [];

  // Create a state to hold filter values for each column
  const [filters, setFilters] = useState(
    tableHeaders.reduce((acc, header) => ({ ...acc, [header]: "" }), {})
  );

  // Handle changes in filter inputs
  const handleFilterChange = (header, value) => {
    setFilters({ ...filters, [header]: value });
  };

  // Filter data based on the current filter values
  
  const filteredData = data.filter((row) =>
    tableHeaders.every((header) =>
      row[header]
        ?.toString()
        .toLowerCase()
        .includes(filters[header].toLowerCase())
    )
  );

  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="filterable table">
        <TableHead>
          <TableRow>
            {tableHeaders.map((header) => (
              <TableCell
                key={header}
                sx={{
                  border: "1px solid lightgrey",
                  fontWeight: "bold",
                  whiteSpace: "normal",
                  margin: "1px",
                  padding: "8px",
                  fontSize: "14px",
                }}
              >
                {header.charAt(0).toUpperCase() + header.slice(1)}
              </TableCell>
            ))}
          </TableRow>
          <TableRow>
            {tableHeaders.map((header) => (
              <TableCell key={header}>
                <TextField
                  variant="outlined"
                  size="small"
                  placeholder={`Filter ${header}`}
                  value={filters[header] || ""}
                  onChange={(e) =>
                    handleFilterChange(header, e.target.value)
                  }
                  sx={{ 
                    // border: "1px solid lightgrey",
                    fontWeight: "bold",
                    whiteSpace: "normal",
                    margin: "1px",
                    padding: "8px",
                    fontSize: "14px",
                  }}
                />
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {filteredData.map((row, rowIndex) => (
            <TableRow
              key={rowIndex}
              onClick={() => onRowClick(row)} // Add onClick handler
              sx={{ cursor: "pointer" }}
            >
              {tableHeaders.map((header) => (
                <TableCell
                  key={header}
                  sx={{
                    border: "1px solid lightgrey",
                    whiteSpace: "normal",
                    margin: "1px",
                    padding: "8px",
                    fontSize: "14px",
                  }}
                >
                  {row[header]} {/* Dynamically fetch the corresponding value */}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default TableDynamicwithFilters;