import {useState} from "react";
import {EmotionStatsTable} from "../../components/EmotionStatsTable";
import {toast} from "react-toastify";
import CalculateRecommendations from "../../components/CalculateRecommendations";

export default function EmotionStats() {
    const [date, setDate] = useState<string>("");
    const [data, setData] = useState<any | null>(null);
    const [loading, setLoading] = useState(false);

    const fetchStats = async () => {
        if (!date) return toast.error("Select a date");

        setLoading(true);
        try {
            const response = await fetch(`http://localhost:9999/stats/day?date=${date}`);
            const json = await response.json();
            setData(json);
        } catch (e: any) {
            toast.error(e.toString)
        }
        setLoading(false);
    };

    return <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="d-flex flex-column align-items-center w-50">
            <div className="input-group mb-3 w-50">
                <input
                    type="date"
                    className="form-control"
                    value={date}
                    onChange={e => setDate(e.target.value)}
                />
                <button className="btn btn-primary" onClick={fetchStats}>Load</button>
            </div>

            {loading && <p>Loading...</p>}

            {data ? <EmotionStatsTable data={data}/> : "No data yet"}

            {data && <h5>Recommendations for Emotions</h5>}
            {data && <CalculateRecommendations emotions={data.dominant_group_emotion}/>}
        </div>
    </div>
}
