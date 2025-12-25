import React from "react";

type EmotionalStatsApiResponse = {
    total_faces: number,
    aggregated_emotional_profile: Record<string, number>;
    dominant_group_emotion: string[];
};

export function EmotionStatsTable({data}: { data: EmotionalStatsApiResponse }) {
    const {total_faces, aggregated_emotional_profile, dominant_group_emotion} = data;

    return (
        <div className="container mt-4">
            <h6>Total Faces for this date: {total_faces ? total_faces : "None"}</h6>

            <table className="table table-bordered table-striped mt-3">
                <thead>
                <tr>
                    <th>Emotion</th>
                    <th>Aggregated Emotional Profile</th>
                    <th>Dominant Group Emotion</th>
                </tr>
                </thead>
                <tbody>
                {Object.keys(aggregated_emotional_profile).map((emotion) => {
                    const score = aggregated_emotional_profile[emotion];
                    const isDominant = dominant_group_emotion.includes(emotion);

                    return (
                        <tr key={emotion}>
                            <td>{emotion}</td>
                            <td>{score.toFixed(2)}</td>
                            <td>{isDominant ? "✔" : ""}</td>
                        </tr>
                    );
                })}
                </tbody>
            </table>
        </div>
    );
}
