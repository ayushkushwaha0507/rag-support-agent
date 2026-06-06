import axios from "axios";

export const checkAiHealth = async () => {
    const response = await axios.get("http://localhost:8000/");
    return response.data;
};