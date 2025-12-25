import {ChangeEvent, useState} from "react";
import {ErrorDto, JwtUserDto} from "../../utils/ResponseDtoUtils";
import {toast} from "react-toastify";
import {useNavigate} from "react-router-dom";
import {COFFEE_ROBOT_JWT} from "../../hooks/useAuth";

const Register = () => {
    const [name, setName] = useState("");
    const [surname, setSurname] = useState("");
    const [age, setAge] = useState("");
    const [gender, setGender] = useState("");
    const [mail, setMail] = useState("");
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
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

            const body = {
                "name": name,
                "surname": surname,
                "age": age,
                "gender": gender,
                "mail": mail,
                "imageBase64": (await toBase64(selectedFile))
            }

            fetch("http://localhost:8080/api/v1/users", {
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
                    navigate("/home");
                }
            }).catch(error => toast.error(error.message));
        }
    };

    return <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="d-flex flex-column align-items-center w-50">
            {preview && <img className="w-75 mb-1" src={preview} alt="Preview"/>}
            <div className="input-group">

                <div className="d-flex flex-column align-items-center w-50">
                    <input className="form-control me-1 mb-1" type="text" placeholder="Name"
                           aria-label="Name" value={name} onChange={(event) => setName(event.target.value)}/>
                    <input className="form-control me-1 mb-1" type="text" placeholder="Surname"
                           aria-label="Surname" value={surname} onChange={(event) => setSurname(event.target.value)}/>
                    <input className="form-control me-1 mb-1" type="number" placeholder="Age"
                           aria-label="Age" value={age} onChange={(event) => setAge(event.target.value)}/>
                    <input className="form-control me-1 mb-1" type="text" placeholder="Gender"
                           aria-label="Gender" value={gender} onChange={(event) => setGender(event.target.value)}/>
                    <input className="form-control me-1" type="text" placeholder="Mail"
                           aria-label="Mail" value={mail} onChange={(event) => setMail(event.target.value)}/>
                </div>

                <div className="d-flex align-self-center mw-20">
                    <input type="file" className="form-control" id="inputGroupFile04"
                           aria-describedby="inputGroupFileAddon04"
                           aria-label="Upload" onChange={handleFileChange}/>
                    <button className="btn btn-outline-secondary" type="button" id="inputGroupFileAddon04"
                            disabled={!(selectedFile && name && surname && age && gender && mail)}
                            onClick={handleSubmit}>Upload
                    </button>
                </div>

            </div>
        </div>
    </div>
}

export default Register;
