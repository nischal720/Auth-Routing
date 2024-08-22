import * as React from "react";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { useFormik } from "formik";
import * as Yup from "yup"; // For validation
import RenderForm from "../../Resuable/RenderForm"; // Assume this is your custom form renderer
import { useEffect } from "react";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  height: "70vh",
  overflow: "auto",
  width: 600, // Adjusted width for more fields
  bgcolor: "background.paper",
  borderRadius: 2, // Rounded corners
  border: "1px solid #ddd", // Lighter border
  boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)", // Subtle shadow
  p: 4,
};

// Define the fields based on your lead data
const fields = [
  { label: "Name", name: "name", type: "text", col: 12, required: true },
  { label: "Email", name: "email", type: "email", col: 12, required: true },
  {
    label: "Contact Number",
    name: "contactNumber",
    type: "text",
    col: 12,
    required: true,
  },
  { label: "Address", name: "address", type: "text", col: 12, required: false },
  {
    label: "Designation",
    name: "designation",
    type: "text",
    col: 12,
    required: false,
  },
  {
    label: "Existing Software",
    name: "existingSoftware",
    type: "text",
    col: 12,
    required: false,
  },
  {
    label: "Introduced On",
    name: "introducedOn",
    type: "date",
    col: 12,
    required: false,
  },
  {
    label: "Land Line Number",
    name: "landLineNumber",
    type: "text",
    col: 12,
    required: false,
  },
  {
    label: "Lead Status",
    name: "leadStatus",
    type: "text",
    col: 12,
    required: false,
  },
  {
    label: "Marketing Status",
    name: "marketingStatus",
    type: "text",
    col: 12,
    required: false,
  },
  { label: "URL", name: "url", type: "url", col: 12, required: false },
  {
    label: "Total Branch",
    name: "totalBranch",
    type: "number",
    col: 12,
    required: false,
  },
];

export default function KeepMountedModal(props) {
  const { leadData, openModal, initialValues, onCloseModal } = props;
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    onCloseModal();
  };

  useEffect(() => {
    if (openModal) {
      setOpen(true);
    }
  }, [openModal]);

  const formik = useFormik({
    initialValues:
      Object.keys(initialValues)?.length > 0
        ? { ...initialValues }
        : {
            name: leadData.name || "",
            email: leadData.email || "",
            contactNumber: leadData.contactNumber || "",
            address: leadData.address || "",
            designation: leadData.designation || "",
            existingSoftware: leadData.existingSoftware || "",
            introducedOn: leadData.introducedOn || "",
            landLineNumber: leadData.landLineNumber || "",
            leadStatus: leadData.leadStatus || "",
            marketingStatus: leadData.marketingStatus || "",
            url: leadData.url || "",
            totalBranch: leadData.totalBranch || "",
          },
    validationSchema: Yup.object({
      name: Yup.string().required("Required"),
      email: Yup.string().email("Invalid email address").required("Required"),
      contactNumber: Yup.string().required("Required"),
    }),
    enableReinitialize: true,
    onSubmit: (values) => {
      props.onSave(values);
      handleClose();
    },
  });

  return (
    <div>
      <Button onClick={handleOpen} color="error" variant="contained">
        {Object.keys(initialValues)?.length > 0 ? "Edit Lead" : "Add Lead"}
      </Button>
      <Modal
        sx={{ maxHeight: "70vh" }}
        keepMounted
        open={open}
        onClose={handleClose}
        aria-labelledby="keep-mounted-modal-title"
        aria-describedby="keep-mounted-modal-description"
      >
        <Box sx={style}>
          <Typography
            id="keep-mounted-modal-title"
            variant="h6"
            component="h2"
            sx={{ mb: 2 }}
          >
            {leadData.id ? "EDIT/UPDATE LEAD" : "ADD LEAD"}
          </Typography>
          <RenderForm fields={fields} formik={formik} />
          <Button
            onClick={formik.submitForm}
            color="primary"
            variant="contained"
            sx={{ mt: 2 }}
          >
            Save
          </Button>
        </Box>
      </Modal>
    </div>
  );
}
