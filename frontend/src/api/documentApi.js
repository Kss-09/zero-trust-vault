import axios from "axios";

const API =
    import.meta.env.VITE_API_URL;

export async function uploadDocument(
    formData,
    accessToken
) {

    const response =
        await axios.post(
            `${API}/documents/upload`,
            formData,
            {
                headers: {
                    Authorization:
                        `Bearer ${accessToken}`
                }
            }
        );

    return response.data.data;
}

export async function getDocuments(
    accessToken
) {

    const response =
        await axios.get(
            `${API}/documents`,
            {
                headers: {
                    Authorization:
                        `Bearer ${accessToken}`
                }
            }
        );

    return response.data.data;
}

export async function getMetadata(
    id,
    accessToken
) {

    const response =
        await axios.get(
            `${API}/documents/${id}/metadata`,
            {
                headers: {
                    Authorization:
                        `Bearer ${accessToken}`
                }
            }
        );

    return response.data.data;
}

export async function downloadDocument(
    id,
    accessToken
) {

    const response =
        await axios.get(
            `${API}/documents/${id}/download`,
            {
                responseType: "arraybuffer",

                headers: {
                    Authorization:
                        `Bearer ${accessToken}`
                }
            }
        );

    return response.data;
}

export async function deleteDocument(
    id,
    token
) {

    await axios.delete(
        `${API}/documents/${id}`,
        {
            headers: {
                Authorization:
                    `Bearer ${token}`
            }
        }
    );
}