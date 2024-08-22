import { Delete, Edit } from "@mui/icons-material";
import { Box, IconButton, Tooltip } from "@mui/material";
import {
  MaterialReactTable,
  useMaterialReactTable,
} from "material-react-table";
import { useCallback } from "react";
import "./CustomTable.css";
import { useTheme } from "@emotion/react";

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

  const theme = useTheme();
  const handleDeleteRow = useCallback((row) => {
    if (props.handleDeleteRow) {
      props.handleDeleteRow(row);
    }
  }, []);

  const handleEditRow = useCallback((row) => {
    props.handleEdit(row);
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
    enableColumnResizing: props.enableColumnResizing || true,
    enableHiding: props?.enableHiding || true,
    enableColumnFilters: props?.enableColumnFilters || true,
    enableSorting: props?.enableSorting || true,
    state: { isLoading: props.isLoading || false },
    initialState: {
      density: props?.density || "compact",
      pagination: {
        pageSize: props?.pageSize || 100, // Set default page size to 5
        pageIndex: 0,
      },
    },
    muiTableHeadRowProps: {
      sx: {
        backgroundColor:
          props?.headerBackgroundColor || theme.palette.primary["900"],
        color: props?.headerColor || "#ffff",
      },
    },
    muiTableBodyRowProps: ({ row }) => ({
      sx: {
        cursor: "pointer",
        backgroundColor: "#ffff",
      },
    }),

    renderRowActions: ({ row, table }) => {
      return (
        <Box sx={{ display: "flex", gap: "0.1rem", width: "fit-content" }}>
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
