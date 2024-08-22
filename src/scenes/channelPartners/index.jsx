import { Box, useTheme } from "@mui/material";
import { tokens } from "../../theme";
import Header from "../../components/Header";
import { useEffect, useState } from "react";
import { axiosInstance } from "../../axios/axiosInterceptor";
import CustomTable from "../../Resuable/customTable/CustomTable";
import toast from "react-hot-toast";
import { getErrorMessage } from "../../utility/getErrorMessage";

const Invoices = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const [data, setData] = useState([]);

  const columns = [
    { accessorKey: "id", header: "ID", id: 1, size: 100 },
    {
      accessorKey: "channelPartnerName",
      header: "Channel Partner Name",
      flex: 1,
      cellClassName: "name-column--cell",
      id: 2,
      size: 120,
    },
    {
      accessorKey: "contactNumber",
      header: "Contact Number",
      flex: 1,
      id: 3,
      size: 120,
    },
    {
      accessorKey: "email",
      header: "Email",
      flex: 1,
      id: 4,
      size: 120,
    },
    {
      accessorKey: "address",
      header: "Address",
      flex: 1,
      id: 5,
      size: 120,
    },
    {
      accessorKey: "city",
      header: "City",
      flex: 1,
      id: 6,
      size: 120,
    },
    {
      accessorKey: "state",
      header: "State",
      flex: 1,
      id: 7,
      size: 100,
    },
    {
      accessorKey: "country",
      header: "Country",
      flex: 1,
      id: 8,
      size: 120,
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
        toast.success("Success");
        setData(formattedData); // Update state with the formatted data
      } catch (error) {
        toast.error(getErrorMessage(error));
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
        <CustomTable
          columns={columns}
          data={staticData}
          handleEdit={(rows) => alert(JSON.stringify(rows))}
          enableEdit
          editIconEnable
        />
      </Box>
    </Box>
  );
};

export default Invoices;
