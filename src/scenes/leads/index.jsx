import { Box, Button } from "@mui/material";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { tokens } from "../../theme";
import Header from "../../components/Header";
import { useTheme } from "@mui/material";
import { axiosInstance } from "../../axios/axiosInterceptor";
import React, { useEffect, useState } from "react";
import CardBox from "../../components/card/CardBox";
import KeepMountedModal from "../../components/modal/KeepMountedModal";

const Contacts = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  const [data, setData] = useState([]);


  const [leadData, setLeadData] = React.useState({
    name: '',
    email: '',
    contactNumber: '',
    address: '',
    designation: '',
    existingSoftware: '',
    introducedOn: '',
    landLineNumber: '',
    leadStatus: '',
    marketingStatus: '',
    url: '',
    totalBranch: '',
  });

  const handleSave = (updatedLead) => {
    // Handle the save or update logic here
    console.log(updatedLead);
  };

  const columns = [
    { field: "id", headerName: "ID", flex: 0.5 },
    { field: "createdBy", headerName: "Created By" },
    {
      field: "name",
      headerName: "Name",
      flex: 1,
      cellClassName: "name-column--cell",
    },
    {
      field: "designation",
      headerName: "Designation",
      flex: 1,
    },
    {
      field: "contactNumber",
      headerName: "Phone Number",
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
      field: "introducedOn",
      headerName: "Introduced On",
      flex: 1,
    },
    {
      field: "leadStatus",
      headerName: "Lead Status",
      flex: 1,
    },
    {
      field: "marketingStatus",
      headerName: "Marketing Status",
      flex: 1,
    },
    {
      field: "url",
      headerName: "URL",
      flex: 1,
    }
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axiosInstance.get("/api/lead");
        // Assuming response.data is an array of objects
        console.log("Data fetched:", response.data);

        // Map the response to the structure expected by DataGrid
        const formattedData = response.data.detail.content.map((item) => ({
          id: item.id,
          createdBy: item.createdBy,
          name: item.name,
          designation: item.designation,
          contactNumber: item.contactNumber,
          email: item.email,
          address: item.address,
          introducedOn: item.introducedOn,
          leadStatus: item.leadStatus,
          marketingStatus: item.marketingStatus,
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
      <Header
        title="Leads"
        subtitle="List of Leads"
      />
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
          "& .MuiDataGrid-toolbarContainer .MuiButton-text": {
            color: `${colors.grey[100]} !important`,
          },
        }}
      >
        <Button variant="contained" color="secondary">
        <KeepMountedModal leadData={leadData} onSave={handleSave} />
        </Button>


        <DataGrid
          rows={data} // Use the fetched data
          columns={columns}
          components={{ Toolbar: GridToolbar }}
        />
        {/* <CardBox data={data} /> */}
        hello
      </Box>
    </Box>
  );
};

export default Contacts;
