import {ChangeEvent, use, useState} from "react";
import {ErrorDto, JwtUserDto} from "../../utils/ResponseDtoUtils";
import {useNavigate} from "react-router-dom";
import {toast} from "react-toastify";
import {COFFEE_ROBOT_JWT, useAuth} from "../../hooks/useAuth";

const Login = () => {
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const user = useAuth();
    const navigate = useNavigate();

    const toBase64 = (file: File): Promise<string> =>
        new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve((reader.result as string).split(",")[1]);
            reader.onerror = error => reject(error);
        });

    const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setSelectedFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async () => {
        if (selectedFile) {
            console.log('Submitting file:', selectedFile?.name);

            let body = {
                "imageBase64": (await toBase64(selectedFile))
            }

            fetch("http://localhost:8080/api/v1/users/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(body),
            }).then(async response => {
                if (!response.ok) {
                    const error = await response.json() as ErrorDto;
                    throw new Error(error.message);
                }
                const data = await response.json() as JwtUserDto;
                const jwt = data.jwt;
                if (jwt) {
                    localStorage.setItem(COFFEE_ROBOT_JWT, jwt);
                    if (user != null) {
                        await saveEmotion(user.id, selectedFile);
                    }
                    navigate("/home");
                }
            }).catch(error => toast.error(error.message));

        }
    };

    const saveEmotion = async (userId: number, file: File) => {
        const formData = new FormData();
        formData.append("file", file);
        console.log(userId)

        await fetch(`http://localhost:9999/emotional-profile?user_id=${userId}`, {
            method: "POST",
            body: formData,
        }).then(async response => console.log(response))
            .catch(error => toast.error(error.message))
    }

    return <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="d-flex flex-column align-items-center w-50">
            {preview && <img className="w-75 mb-1" src={preview} alt="Preview"/>}
            <div className="input-group">
                <input type="file" className="form-control" id="inputGroupFile04"
                       aria-describedby="inputGroupFileAddon04"
                       aria-label="Upload" onChange={handleFileChange}/>
                <button className="btn btn-outline-secondary" type="button" id="inputGroupFileAddon04"
                        onClick={handleSubmit}>Upload
                </button>
            </div>
        </div>
    </div>
}

export default Login;
