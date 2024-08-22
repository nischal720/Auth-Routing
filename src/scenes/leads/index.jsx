import { Box, Button } from "@mui/material";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { tokens } from "../../theme";
import Header from "../../components/Header";
import { useTheme } from "@mui/material";
import { axiosInstance } from "../../axios/axiosInterceptor";
import React, { useEffect, useState } from "react";
import CardBox from "../../components/card/CardBox";
import KeepMountedModal from "../../components/modal/KeepMountedModal";
import CustomTable from "../../Resuable/customTable/CustomTable";

const Contacts = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const [selectedRow, setselectedRow] = useState({});
  const [showModal, setshowModal] = useState(false);

  const [data, setData] = useState([]);

  const [leadData, setLeadData] = React.useState({
    name: "",
    email: "",
    contactNumber: "",
    address: "",
    designation: "",
    existingSoftware: "",
    introducedOn: "",
    landLineNumber: "",
    leadStatus: "",
    marketingStatus: "",
    url: "",
    totalBranch: "",
  });

  const handleSave = (updatedLead) => {
    // Handle the save or update logic here
    console.log(updatedLead);
  };

  const columns = [
    { accessorKey: "createdBy", header: "Created By", id: 1, size: 120 },
    {
      accessorKey: "name",
      header: "Name",
      flex: 1,
      id: 2,
      size: 120,
      cellClassName: "name-column--cell",
    },
    {
      accessorKey: "designation",
      header: "Designation",
      flex: 1,
      id: 3,
      size: 120,
    },
    {
      accessorKey: "contactNumber",
      header: "Phone Number",
      flex: 1,
      id: 4,
      size: 120,
    },
    {
      accessorKey: "email",
      header: "Email",
      flex: 1,
      id: 5,
      size: 120,
    },
    {
      accessorKey: "address",
      header: "Address",
      flex: 1,
      id: 6,
      size: 120,
    },
    {
      accessorKey: "introducedOn",
      header: "Introduced On",
      flex: 1,
      id: 7,
      size: 120,
    },
    {
      accessorKey: "leadStatus",
      header: "Lead Status",
      flex: 1,
      id: 8,
      size: 120,
    },
    {
      accessorKey: "marketingStatus",
      header: "Marketing Status",
      flex: 1,
      id: 9,
      size: 120,
    },
    {
      accessorKey: "url",
      header: "URL",
      flex: 1,
      id: 10,
      size: 120,
    },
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

  const handleEditTableData = (rowData) => {
    setselectedRow(rowData);
    setshowModal(true);
  };

  return (
    <Box m="20px">
      <Header title="Leads" subtitle="List of Leads" />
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
        <KeepMountedModal
          leadData={leadData}
          onSave={handleSave}
          openModal={showModal}
          initialValues={selectedRow}
          onCloseModal={() => {
            setshowModal(false);
            setselectedRow({});
          }}
        />
        {/* <DataGrid
          rows={data} // Use the fetched data
          columns={columns}
          components={{ Toolbar: GridToolbar }}
        /> */}
        <CustomTable
          columns={columns}
          data={[
            {
              id: 1,
              createdBy: "Alice Johnson",
              name: "John Doe",
              designation: "Software Engineer",
              contactNumber: "123-456-7890",
              email: "john.doe@example.com",
              address: "123 Main St, Springfield",
              introducedOn: "2024-08-01",
              leadStatus: "Interested",
              marketingStatus: "Contacted",
              url: "http://example.com/johndoe",
            },
            {
              id: 2,
              createdBy: "Bob Smith",
              name: "Jane Smith",
              designation: "Project Manager",
              contactNumber: "987-654-3210",
              email: "jane.smith@example.com",
              address: "456 Elm St, Springfield",
              introducedOn: "2024-08-05",
              leadStatus: "Not Interested",
              marketingStatus: "Not Contacted",
              url: "http://example.com/janesmith",
            },
            {
              id: 3,
              createdBy: "Charlie Brown",
              name: "Emily Davis",
              designation: "UX Designer",
              contactNumber: "555-123-4567",
              email: "emily.davis@example.com",
              address: "789 Oak St, Springfield",
              introducedOn: "2024-08-10",
              leadStatus: "Pending",
              marketingStatus: "In Progress",
              url: "http://example.com/emilydavis",
            },
            {
              id: 4,
              createdBy: "Diana Prince",
              name: "Michael Johnson",
              designation: "Data Scientist",
              contactNumber: "321-654-0987",
              email: "michael.johnson@example.com",
              address: "101 Pine St, Springfield",
              introducedOn: "2024-08-12",
              leadStatus: "Closed",
              marketingStatus: "Follow-Up Needed",
              url: "http://example.com/michaeljohnson",
            },
          ]}
          handleEdit={(rows) => handleEditTableData(rows)}
          enableEdit
          deteleIconEnable
          editIconEnable
          handleDeleteRow={(rows) => {
            //same as edit to get a selected rowdata hai aautai process
            alert(JSON.stringify(rows));
          }}
        />
      </Box>
    </Box>
  );
};

export default Contacts;
