import { Delete, Edit } from "@mui/icons-material";
import { Box, IconButton, Tooltip } from "@mui/material";
import {
  MaterialReactTable,
  useMaterialReactTable,
} from "material-react-table";
import { useCallback } from "react";
import "./CustomTable.css";

const CustomTable = (props) => {
  const {
    columns,
    data,
    enableBottomToolbar,
    enableStickyHeader,
    enableStickyFooter,
    enablePagination,
    deteleIconEnable,
    editIconEnable,
    enableEdit,
    rowsPerPage,
  } = props;
  const handleDeleteRow = useCallback((row) => {
    if (props.handleDeleteRow) {
      props.handleDeleteRow(row);
    }
  }, []);

  const handleEditRow = useCallback((row) => {
    props.handleEdit(row);
    console.log(row)
  }, []);

  const table = useMaterialReactTable({
    columns: columns,
    data: data,
    enableBottomToolbar: enableBottomToolbar,
    enableStickyHeader: true || enableStickyHeader,
    enableEditing: enableEdit,
    enableStickyFooter: enableStickyFooter,
    enablePagination: enablePagination,
    muiTableContainerProps: { sx: { maxHeight: "400px", maxWidth: "100%" } },
    muiTablePaginationProps: {
      rowsPerPageOptions: [5, 10, 20, 100] || rowsPerPage,
    },
    enableColumnResizing: false,

    initialState: {
      density: props?.density || "compact",
      pagination: {
        pageSize: props?.pageSize || 100, // Set default page size to 5
        pageIndex: 0,
      },
    },
    renderRowActions: ({ row, table }) => {
      return (
        <Box sx={{ display: "flex", gap: "0.1rem" }}>
          {editIconEnable && (
            <Tooltip arrow placement="left" title="Edit">
              <IconButton onClick={() => handleEditRow(row.original)}>
                <Edit />
              </IconButton>
            </Tooltip>
          )}
          {deteleIconEnable && (
            <Tooltip arrow placement="right" title="Delete">
              <IconButton
                color="error"
                onClick={() => handleDeleteRow(row.original)}
              >
                <Delete />
              </IconButton>
            </Tooltip>
          )}
        </Box>
      );
    },
  });

  return <MaterialReactTable table={table} />;
};

export default CustomTable;
