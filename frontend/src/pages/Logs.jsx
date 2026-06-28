import { useEffect, useState } from "react";

function Logs() {

  const [logs, setLogs] = useState([]);

  useEffect(() => {

    loadLogs();

  }, []);

  const loadLogs = async () => {

    try {

      const response =
        await fetch(
          "http://127.0.0.1:8000/logs"
        );

      const data =
        await response.json();

      setLogs(data);

    } catch (error) {

      console.error(error);

    }

  };

  return (

    <div
      style={{
        padding: "30px"
      }}
    >

      <h1>
        Access Logs
      </h1>

      <br />

      <div
        style={{
          background: "#1e293b",
          padding: "20px",
          borderRadius: "10px"
        }}
      >

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse"
          }}
        >

          <thead>

            <tr>

              <th>ID</th>

              <th>Employee ID</th>

              <th>Name</th>

              <th>Access Type</th>

              <th>Timestamp</th>

            </tr>

          </thead>

          <tbody>

            {logs.map((log) => (

              <tr
                key={log.id}
              >

                <td>
                  {log.id}
                </td>

                <td>
                  {log.employee_id}
                </td>

                <td>
                  {log.employee_name}
                </td>

                <td>

                  <span
                    style={{
                      color:
                        log.access_type === "ENTRY"
                          ? "lightgreen"
                          : "#ff6b6b",
                      fontWeight: "bold"
                    }}
                  >
                    {log.access_type}
                  </span>

                </td>

                <td>
                  {
                    new Date(
                      log.timestamp
                    ).toLocaleString()
                  }
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );

}

export default Logs;