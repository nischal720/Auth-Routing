import { Box, Typography, useTheme } from "@mui/material";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { tokens } from "../../theme";
import Header from "../../components/Header";
import { useEffect, useState } from "react";
import { axiosInstance } from "../../axios/axiosInterceptor";

const Invoices = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const [data, setData] = useState([]);

  const columns = [
    { field: "id", headerName: "ID" },
    {
      field: "name",
      headerName: "Name",
      flex: 1,
      cellClassName: "name-column--cell",
    },
    {
      field: "contactPerson",
      headerName: "Contact Person",
      flex: 1,
    },
    {
      field: "contactNumber",
      headerName: "Contact Number",
      flex: 1,
    },
    {
      field: "email",
      headerName: "Email",
      flex: 1,
    },
    {
      field: "address",
      headerName: "Address",
      flex: 1,
    },
    {
      field: "city",
      headerName: "City",
      flex: 1,
    },
    {
      field: "state",
      headerName: "State",
      flex: 1,
    },
    {
      field: "country",
      headerName: "Country",
      flex: 1,
    },
    {
      field: "cellNumber",
      headerName: "Cell Number",
      flex: 1,
    },
    {
      field: "panNo",
      headerName: "PAN Number",
      flex: 1,
    },
    {
      field: "vatNo",
      headerName: "VAT Number",
      flex: 1,
    },
    {
      field: "agreementDate",
      headerName: "Agreement Date",
      flex: 1,
    },
    {
      field: "agreementExpiryDate",
      headerName: "Agreement Expiry Date",
      flex: 1,
    },
    {
      field: "url",
      headerName: "URL",
      flex: 1,
    },
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axiosInstance.get("/api/customer");
        console.log("Data fetched:", response.data);

        // Map the response to the structure expected by DataGrid
        const formattedData = response.data.detail.content.map((item) => ({
          id: item.id,
          name: item.name,
          contactPerson: item.contactPerson,
          contactNumber: item.contactNumber,
          email: item.email,
          address: item.address,
          city: item.city,
          state: item.state,
          country: item.country,
          cellNumber: item.cellNumber,
          panNo: item.panNo,
          vatNo: item.vatNo,
          agreementDate: item.agreementDate,
          agreementExpiryDate: item.agreementExpiryDate,
          url: item.url,
        }));

        setData(formattedData); // Update state with the formatted data
      } catch (error) {
        console.error("Error fetching data:", error.message);
        if (error.response) {
          console.error("Response data:", error.response.data);
          console.error("Response status:", error.response.status);
          console.error("Response headers:", error.response.headers);
        } else if (error.request) {
          console.error("Request data:", error.request);
        } else {
          console.error("Error message:", error.message);
        }
        console.error("Error config:", error.config);
      }
    };

    fetchData();
  }, []);

  return (
    <Box m="20px">
      <Header title="Customers" subtitle="Managing the Customers" />
      <Box
        m="40px 0 0 0"
        height="75vh"
        sx={{
          "& .MuiDataGrid-root": {
            border: "none",
          },
          "& .MuiDataGrid-cell": {
            borderBottom: "none",
          },
          "& .name-column--cell": {
            color: colors.greenAccent[300],
          },
          "& .MuiDataGrid-columnHeaders": {
            backgroundColor: colors.blueAccent[700],
            borderBottom: "none",
          },
          "& .MuiDataGrid-virtualScroller": {
            backgroundColor: colors.primary[400],
          },
          "& .MuiDataGrid-footerContainer": {
            borderTop: "none",
            backgroundColor: colors.blueAccent[700],
          },
          "& .MuiCheckbox-root": {
            color: `${colors.greenAccent[200]} !important`,
          },
        }}
      >
        <DataGrid
          checkboxSelection
          rows={data} // Use the fetched data
          columns={columns}
          components={{ Toolbar: GridToolbar }}
        />
      </Box>
    </Box>
  );
};

export default Invoices;
