import axios from "axios";

export default axios.create({
  baseURL: "https://api.rawg.io/api",
  params: {
    key: "abb7149ff36a43f29ef4308d445215e5",
  },
});
