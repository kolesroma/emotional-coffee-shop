import React from "react";

type EmotionalApiResponse = {
    total_faces: number;
    aggregated_emotional_profile: Record<string, number>;
    emotion_summary: Record<string, number>;
    dominant_group_emotion: string[];
};

export function EmotionResultTable({ data }: { data: EmotionalApiResponse }) {
    const { aggregated_emotional_profile, emotion_summary, total_faces, dominant_group_emotion } = data;

    return (
        <div className="container mt-4">

            <table className="table table-bordered table-striped mt-3">
                <thead>
                <tr>
                    <th>Emotion</th>
                    <th>Face Count {total_faces}</th>
                    <th>Aggregated Emotional Profile</th>
                    <th>Dominant Group Emotion</th>
                </tr>
                </thead>
                <tbody>
                {Object.keys(aggregated_emotional_profile).map((emotion) => {
                    const score = aggregated_emotional_profile[emotion];
                    const faceCount = emotion_summary[emotion] || 0;
                    const isDominant = dominant_group_emotion.includes(emotion);

                    return (
                        <tr key={emotion}>
                            <td>{emotion}</td>
                            <td>{faceCount}</td>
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
