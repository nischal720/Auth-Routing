import { Box, Typography, useTheme } from "@mui/material";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { tokens } from "../../theme";
import Header from "../../components/Header";
import { useEffect, useState } from "react";
import { axiosInstance } from "../../axios/axiosInterceptor";
import CustomTable from "../../Resuable/customTable/CustomTable";

const Invoices = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const [data, setData] = useState([]);

  const columns = [
    { accessorKey: "id", header: "ID", id: 1 },
    {
      accessorKey: "channelPartnerName",
      header: "Channel Partner Name",
      flex: 1,
      cellClassName: "name-column--cell",
      id: 2,
    },
    {
      accessorKey: "contactNumber",
      header: "Contact Number",
      flex: 1,
      id: 3,
    },
    {
      accessorKey: "email",
      header: "Email",
      flex: 1,
      id: 4,
    },
    {
      accessorKey: "address",
      header: "Address",
      flex: 1,
      id: 5,

    },
    {
      accessorKey: "city",
      header: "City",
      flex: 1,
      id: 6,

    },
    {
      accessorKey: "state",
      header: "State",
      flex: 1,
      id: 7,

    },
    {
      accessorKey: "country",
      header: "Country",
      flex: 1,
      id: 8,

    },
    {
      accessorKey: "url",
      header: "URL",
      flex: 1,
      id: 9,

    },
    {
      accessorKey: "cellNumber",
      header: "Cell Number",
      id: 10,

    },
    {
      
      accessorKey: "vat",
      header: "VAT",
      flex: 1,
      id: 11,

    },
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axiosInstance.get("/api/channelpartner");
        console.log("Data fetched:", response.data);

        // Map the response to the structure expected by DataGrid
        const formattedData = response.data.detail.content.map((item) => ({
          id: item.id,
          channelPartnerName: item.channelPartnerName,
          contactNumber: item.contactNumber,
          email: item.email,
          address: item.address,
          city: item.city,
          state: item.state,
          country: item.country,
          url: item.url,
          cellNumber: item.cellNumber,
          vat: item.vat,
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
      <Header title="Channel Partners" subtitle="List of Channel Partners" />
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
        {/* <DataGrid
          checkboxSelection
          rows={data} // Use the fetched data
          columns={columns}
          components={{ Toolbar: GridToolbar }}
        /> */}
        <CustomTable columns={columns} data={data} />
      </Box>
    </Box>
  );
};

export default Invoices;
