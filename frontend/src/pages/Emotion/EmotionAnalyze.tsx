import {useState, ChangeEvent} from "react";
import {EmotionResultTable} from "../../components/EmotionResultTable";

const EmotionAnalyze = () => {
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [responseData, setResponseData] = useState<any>(null);
    const [loading, setLoading] = useState(false);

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
        if (!selectedFile) return;

        console.log("Submitting file:", selectedFile.name);
        setLoading(true);
        setResponseData(null);

        const formData = new FormData();
        formData.append("file", selectedFile);

        try {
            const res = await fetch("http://localhost:9999/analyze", {
                method: "POST",
                body: formData
            });

            const contentType = res.headers.get("content-type") || "";

            let data;
            if (contentType.includes("application/json")) {
                data = await res.json();
            } else {
                data = await res.text();
            }

            setResponseData(data);
        } catch (e: any) {
            console.error(e);
            setResponseData({error: e.message});
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="d-flex justify-content-center align-items-center vh-100">
            <div className="d-flex flex-column align-items-center w-50">

                {preview && <img className="w-75 mb-1" src={preview} alt="Preview" />}

                <div className="input-group">
                    <input
                        type="file"
                        className="form-control"
                        aria-label="Upload"
                        onChange={handleFileChange}
                        accept="image/*"
                    />
                    <button
                        className="btn btn-outline-secondary"
                        type="button"
                        onClick={handleSubmit}
                        disabled={loading}
                    >
                        {loading ? "Processing..." : "Analyze"}
                    </button>
                </div>

                { responseData ? <EmotionResultTable data={responseData}/> : "No data yet"}


            </div>
        </div>
    );
};

export default EmotionAnalyze;
