import { useRef, useState, useEffect } from "react";

function VehicleGate() {

  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const [result, setResult] = useState(null);

  useEffect(() => {

    const startCamera = async () => {

      try {

        const stream =
          await navigator.mediaDevices.getUserMedia({
            video: true
          });

        videoRef.current.srcObject = stream;

      } catch (error) {

        console.error(
          "Camera Error:",
          error
        );

      }

    };

    startCamera();

  }, []);

  const recognizeVehicle = async () => {

    const canvas =
      canvasRef.current;

    canvas.width =
      videoRef.current.videoWidth;

    canvas.height =
      videoRef.current.videoHeight;

    const ctx =
      canvas.getContext("2d");

    ctx.drawImage(
      videoRef.current,
      0,
      0
    );

    canvas.toBlob(
      async (blob) => {

        try {

          const formData =
            new FormData();

          formData.append(
            "file",
            blob,
            "vehicle.jpg"
          );

          const response =
            await fetch(
              "http://127.0.0.1:8000/recognize-vehicle",
              {
                method: "POST",
                body: formData
              }
            );

          const data =
            await response.json();

          setResult(data);

        } catch (error) {

          console.error(error);

        }

      },
      "image/jpeg"
    );

  };

  return (

    <div
      style={{
        padding: "30px"
      }}
    >

      <h1>
        Vehicle Gate
      </h1>

      <div
        style={{
          background: "#1e293b",
          padding: "20px",
          borderRadius: "10px"
        }}
      >

        <h2>
          Number Plate Recognition
        </h2>

        <br />

        <video
          ref={videoRef}
          autoPlay
          playsInline
          className="video"
        />

        <br />
        <br />

        <button
          className="recognize-btn"
          onClick={
            recognizeVehicle
          }
        >
          Scan Vehicle
        </button>

      </div>

      <br />

      <div
        style={{
          background: "#1e293b",
          padding: "20px",
          borderRadius: "10px"
        }}
      >

        <h2>
          Recognition Result
        </h2>

        <br />

        {result ? (

          <div>

            <h3
              style={{
                color:
                  result.status ===
                  "Access Granted"
                    ? "lightgreen"
                    : "red"
              }}
            >
              {result.status}
            </h3>

            <br />

            <p>
              <strong>
                Vehicle Number:
              </strong>{" "}
              {
                result.vehicle_number
              }
            </p>

            {result.status ===
            "Access Granted" ? (

              <>

                <p>
                  <strong>
                    Employee ID:
                  </strong>{" "}
                  {
                    result.employee_id
                  }
                </p>

                <p>
                  <strong>
                    Name:
                  </strong>{" "}
                  {result.name}
                </p>

                <p>
                  <strong>
                    Department:
                  </strong>{" "}
                  {
                    result.department
                  }
                </p>

              </>

            ) : (

              <p>
                {result.message}
              </p>

            )}

          </div>

        ) : (

          <p>
            No vehicle scanned yet.
          </p>

        )}

      </div>

      <canvas
        ref={canvasRef}
        style={{
          display: "none"
        }}
      />

    </div>

  );

}

export default VehicleGate;