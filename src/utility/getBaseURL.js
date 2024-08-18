const envType = import.meta.env.MODE;

export const getBaseUrl = () => {
  if (envType === "development") {
    return "http://localhost:8080";
  }
};
