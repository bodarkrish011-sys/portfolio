import axios from "axios";

/* -------------------------------------------------------------------------- */
/*  Axios instance (base URL lives here, once)                                 */
/* -------------------------------------------------------------------------- */

const api = axios.create({
  baseURL: "https://portfoliobackend-zd3j.onrender.com/api",
  headers: { "Content-Type": "application/json" },
});

/* -------------------------------------------------------------------------- */
/*  Contact                                                                    */
/* -------------------------------------------------------------------------- */

export async function sendContactData(formData) {
  const { data } = await api.post("/data", formData);
  return data;
}
