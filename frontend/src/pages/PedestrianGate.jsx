import { useEffect, useRef, useState } from "react";

function PedestrianGate() {

  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const [result, setResult] =
    useState(null);

  const [autoScan, setAutoScan] =
    useState(false);

  useEffect(() => {

    startCamera();

  }, []);

  useEffect(() => {

    let interval;

    if (autoScan) {

      interval = setInterval(() => {

        recognizeFace();

      }, 3000);

    }

    return () => {

      if (interval) {

        clearInterval(interval);

      }

    };

  }, [autoScan]);

  const startCamera = async () => {

    try {

      const stream =
        await navigator.mediaDevices.getUserMedia({
          video: true
        });

      videoRef.current.srcObject =
        stream;

    } catch (error) {

      console.error(error);

    }

  };

  const recognizeFace = async () => {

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

    canvas.toBlob(async (blob) => {

      try {

        const formData =
          new FormData();

        formData.append(
          "file",
          blob,
          "capture.jpg"
        );

        const response =
          await fetch(
            "http://127.0.0.1:8000/recognize-face",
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

    }, "image/jpeg");

  };

  return (

    <div
      style={{
        padding: "30px"
      }}
    >

      <h1>
        Pedestrian Gate
      </h1>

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
        onClick={recognizeFace}
      >
        Scan Faces
      </button>

      <br />
      <br />

      <button
        className="recognize-btn"
        onClick={() =>
          setAutoScan(
            !autoScan
          )
        }
      >
        {
          autoScan
            ? "Stop Auto Scan"
            : "Start Auto Scan"
        }
      </button>

      <br />
      <br />

      {autoScan && (

        <h3
          style={{
            color:
              "lightgreen"
          }}
        >
          AUTO SCAN ACTIVE
        </h3>

      )}

      {result && (

        <div
          className="card"
          style={{
            padding: "20px",
            marginTop: "20px"
          }}
        >

          <h2>
            Recognition Result
          </h2>

          <br />

          {result.status ===
          "Access Granted" ? (

            <>

              <h3
                style={{
                  color:
                    "lightgreen"
                }}
              >
                ACCESS GRANTED
              </h3>

              <br />

              <p>

                <strong>
                  People Recognized:
                </strong>{" "}

                {result.count}

              </p>

              <br />

              {result.people.map(
                (person, index) => (

                  <div
                    key={index}
                    style={{
                      border:
                        "1px solid #444",
                      borderRadius:
                        "10px",
                      padding:
                        "15px",
                      marginBottom:
                        "10px"
                    }}
                  >

                    <p>
                      <strong>
                        Employee ID:
                      </strong>{" "}
                      {
                        person.employee_id
                      }
                    </p>

                    <p>
                      <strong>
                        Name:
                      </strong>{" "}
                      {
                        person.name
                      }
                    </p>

                    <p>
                      <strong>
                        Department:
                      </strong>{" "}
                      {
                        person.department
                      }
                    </p>

                    <p>
                      <strong>
                        Access Type:
                      </strong>{" "}
                      {
                        person.access_type
                      }
                    </p>

                    <p>
                      <strong>
                        Confidence:
                      </strong>{" "}
                      {
                        person.confidence
                      }
                    </p>

                  </div>

                )
              )}

            </>

          ) : (

            <>

              <h3
                style={{
                  color: "red"
                }}
              >
                ACCESS DENIED
              </h3>

              <br />

              <p>
                {
                  result.message
                }
              </p>

            </>

          )}

        </div>

      )}

      <canvas
        ref={canvasRef}
        style={{
          display: "none"
        }}
      />

    </div>

  );

}

export default PedestrianGate;