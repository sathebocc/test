import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import HistogramChart from "./Histogramchart";

function LoadDuration() {
  const { meter_uid } = useParams();
  const navigate = useNavigate();

  const [histogramData, setHistogramData] = useState([]);
  const [ldcData, setLdcData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!meter_uid) return;

    const url = `http://127.0.0.1:8000/bills/load-duration/${meter_uid}/`;
    // const url = `http://127.0.0.1:8000/bills/load-duration/1854542/`;


    setLoading(true);

    fetch(url)
      .then((res) => res.json())
      .then((result) => {
        console.log("API URL:", url);
        console.log("Full API response:", result);

        // ✅ Extract from Django response
        setHistogramData(result.histogram_data || []);
        setLdcData(result.ldc_data || []);
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [meter_uid]);

  return (
    <div>
      <h2>Load Duration Analysis</h2>

      {loading && <p>Loading...</p>}

      {/* Histogram */}
      {!loading && histogramData.length > 0 ? (
        <HistogramChart data={histogramData} />
      ) : (
        !loading && <p>No histogram data</p>
      )}
    </div>
  );
}

export default LoadDuration;