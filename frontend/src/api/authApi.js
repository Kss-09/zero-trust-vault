import axios from "axios";
const API = import.meta.env.VITE_API_URL;

export async function register(data) {

    const response =
        await axios.post(
            `${API}/auth/register`,
            data
        );
    console.log(response.data);
    return response.data.data;
}

export async function login(data) {

    const response =
        await axios.post(
            `${API}/auth/login`,
            data
        );

    return response.data.data;
}

export async function mfaLogin(data) {

    const response =
        await axios.post(
            `${API}/auth/mfa/login`,
            data
        );

    return response.data.data;
}

export async function getSalt(email) {

    const response =
        await axios.get(
            `${API}/auth/salt`,
            {
                params: { email }
            }
        );

    return response.data.data;
}