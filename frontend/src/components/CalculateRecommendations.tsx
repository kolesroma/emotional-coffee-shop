import React, {useEffect, useState} from "react";
import {toast} from "react-toastify";

export default function CalculateRecommendations({emotions}: { emotions: string[] }) {
    const [responseData, setResponseData] = useState<Record<string, string[]>>({});

    useEffect(() => {
        if (!emotions) return;

        fetch("http://localhost:9999/recommendations/calculate", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({emotions})
        }).then(res => res.json())
            .then(data => setResponseData(data))
            .catch(e => toast.error(e.toString))
    }, [emotions]);

    if (!emotions) return <></>;

    return <div className="container p-3">

        <table className="table table-bordered table-striped mt-3">
            <tbody>
            {Object.keys(responseData).map((emotion) => {

                let recommendationList = responseData[emotion];

                return recommendationList.map(recommendation => {
                    return (<tr key={emotion + recommendation}>
                        <td>{emotion}</td>
                        <td>{recommendation}</td>
                    </tr>)
                })

            })}
            </tbody>
        </table>

    </div>
}
