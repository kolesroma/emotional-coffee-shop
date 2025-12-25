import React, {useEffect, useState} from "react";
import {
    BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
    LineChart, Line
} from "recharts";
import {useParams} from "react-router-dom";
import {toast} from "react-toastify";

type ExtendedEmotionalProfileDto = {
    current_emotions: {
        emotions: Record<string, number>;
        created_at: string;
    };
    previous_emotions: {
        emotions: Record<string, number>;
        created_at: string;
    };
    days_visited: string[];
    is_regular: boolean;
};

export default function ExtendedEmotionalProfile() {
    const {id} = useParams();
    const [data, setData] = useState<ExtendedEmotionalProfileDto | null>(null);

    useEffect(() => {
        fetch(`http://localhost:9999/extended-emotional-profile?user_id=${id}`, {
            method: "POST",
            headers: {"Content-Type": "application/json"}
        })
            .then(r => r.json())
            .then(j => setData(j))
            .catch(err => toast(err))
    }, []);

    if (!data) return <div>Loading...</div>;
    if (!data.current_emotions) return <div>No emotions detected</div>;

    const daysVisitedData = data.days_visited.map(d => ({
        day: d,
        value: 1
    }));

    const current = data.current_emotions.emotions;
    const previous = data.previous_emotions.emotions;

    const emotionComparison = Object.keys(current).map(key => ({
        emotion: key,
        previous: previous[key] ?? 0,
        current: current[key] ?? 0
    }));
    const emotionDifference = Object.keys(data.current_emotions.emotions).map(key => ({
        emotion: key,
        diff: data.current_emotions.emotions[key] - data.previous_emotions.emotions[key]
    }));

    return <div className="d-flex justify-content-center align-items-start w-100">
        <div className="p-6 grid gap-6 w-[70%] mx-auto">

            <div className="p-4 rounded-2xl shadow bg-white">
                <h2 className="text-xl mb-2 font-semibold">Days Visited</h2>
                <LineChart width={700} height={250} data={daysVisitedData}>
                    <CartesianGrid strokeDasharray="3 3"/>
                    <XAxis dataKey="day"/>
                    <YAxis/>
                    <Tooltip/>
                    <Line type="monotone" dataKey="value"/>
                </LineChart>
            </div>

            <div className="p-4 rounded-2xl shadow bg-white">
                <h2 className="text-xl mb-2 font-semibold">Regular Client</h2>
                <div className="text-4xl">{data.is_regular ? "✔️" : "❌"}</div>
            </div>

            <div className="p-4 rounded-2xl shadow bg-white">
                <h2 className="text-xl mb-2 font-semibold">Emotion Change</h2>

                <BarChart width={600} height={300} data={emotionComparison}>
                    <CartesianGrid strokeDasharray="3 3"/>
                    <XAxis dataKey="emotion"/>
                    <YAxis/>
                    <Tooltip/>
                    <Bar dataKey="previous"/>
                    <Bar dataKey="current"/>
                </BarChart>
            </div>

            <div className="p-4 rounded-2xl shadow bg-white">
                <h2 className="text-xl mb-2 font-semibold">Emotion Difference</h2>
                <BarChart width={700} height={300} data={emotionDifference}>
                    <CartesianGrid strokeDasharray="3 3"/>
                    <XAxis dataKey="emotion"/>
                    <YAxis/>
                    <Tooltip/>
                    <Bar dataKey="diff"/>
                </BarChart>
            </div>

            <div className="p-4 rounded-2xl shadow bg-white">
                <h2 className="text-xl mb-2 font-semibold">Personal Recommendations</h2>

                {(emotionDifference?.find(e => e.emotion === "happy")?.diff ?? 0) > 30 && (
                    <div className="mb-2 text-green-600 font-medium">
                        😊 You seem much happier lately — we recommend trying our new product!
                    </div>
                )}

                {data.is_regular && (
                    <div className="mb-2 text-blue-600 font-medium">
                        🎉 Thanks for being a regular visitor! *Confetti animation here*
                    </div>
                )}

                {data.is_regular &&
                    (emotionDifference?.find(e => e.emotion === "sad")?.diff ?? 0) > 20 && (
                        <div className="mb-2 text-purple-600 font-medium">
                            💜 We noticed a drop in mood — here is a special discount for you.
                        </div>
                    )}
            </div>

        </div>
    </div>

}
