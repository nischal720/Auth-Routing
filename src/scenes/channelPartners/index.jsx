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
    { accessorKey: "id", header: "ID", id: 1, size: 10 },
    {
      accessorKey: "channelPartnerName",
      header: "Channel Partner Name",
      flex: 1,
      cellClassName: "name-column--cell",
      id: 2,
      size: 50,
    },
    {
      accessorKey: "contactNumber",
      header: "Contact Number",
      flex: 1,
      id: 3,
      size: 50,
    },
    {
      accessorKey: "email",
      header: "Email",
      flex: 1,
      id: 4,
      size: 50,
    },
    {
      accessorKey: "address",
      header: "Address",
      flex: 1,
      id: 5,
      size: 50,
    },
    {
      accessorKey: "city",
      header: "City",
      flex: 1,
      id: 6,
      size: 50,
    },
    {
      accessorKey: "state",
      header: "State",
      flex: 1,
      id: 7,
      size: 50,
    },
    {
      accessorKey: "country",
      header: "Country",
      flex: 1,
      id: 8,
      size: 50,
    },
    {
      accessorKey: "url",
      header: "URL",
      flex: 1,
      id: 9,
      size: 50,
    },
    {
      accessorKey: "cellNumber",
      header: "Cell Number",
      id: 10,
      size: 50,
    },
    {
      accessorKey: "vat",
      header: "VAT",
      flex: 1,
      id: 11,
      size: 50,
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

  const staticData = [
    {
      id: 1,
      channelPartnerName: "Partner A",
      contactNumber: "123-456-7890",
      email: "partnerA@example.com",
      address: "123 Main St",
      city: "City A",
      state: "State A",
      country: "Country A",
      url: "https://partnerA.com",
      cellNumber: "987-654-3210",
      vat: "VAT123",
    },
    {
      id: 2,
      channelPartnerName: "Partner B",
      contactNumber: "234-567-8901",
      email: "partnerB@example.com",
      address: "456 Oak St",
      city: "City B",
      state: "State B",
      country: "Country B",
      url: "https://partnerB.com",
      cellNumber: "876-543-2109",
      vat: "VAT456",
    },
  ];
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
        <CustomTable columns={columns} data={staticData} handleEdit={(rows)=> alert(JSON.stringify(rows))} enableEdit editIconEnable />
      </Box>
    </Box>
  );
};

export default Invoices;
