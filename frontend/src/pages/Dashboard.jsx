import { useEffect, useState } from "react";

function Dashboard() {

  const [employees, setEmployees] = useState(0);
  const [entries, setEntries] = useState(0);
  const [exits, setExits] = useState(0);
  const [recentLogs, setRecentLogs] = useState([]);

  useEffect(() => {

    loadData();

    const interval = setInterval(
      loadData,
      5000
    );

    return () =>
      clearInterval(interval);

  }, []);

  const loadData = async () => {

    try {

      const empResponse =
        await fetch(
          "http://127.0.0.1:8000/employees"
        );

      const empData =
        await empResponse.json();

      setEmployees(
        empData.length
      );

      const logResponse =
        await fetch(
          "http://127.0.0.1:8000/logs"
        );

      const logs =
        await logResponse.json();

      const entryCount =
        logs.filter(
          log =>
            log.access_type ===
            "ENTRY"
        ).length;

      const exitCount =
        logs.filter(
          log =>
            log.access_type ===
            "EXIT"
        ).length;

      setEntries(
        entryCount
      );

      setExits(
        exitCount
      );

      const sortedLogs =
        [...logs].sort(
          (a, b) =>
            new Date(
              b.timestamp
            ) -
            new Date(
              a.timestamp
            )
        );

      setRecentLogs(
        sortedLogs.slice(
          0,
          10
        )
      );

    } catch (error) {

      console.error(
        "Dashboard Error:",
        error
      );

    }

  };

  return (

    <div
      style={{
        padding: "30px"
      }}
    >

      <h1>
        Smart Campus Dashboard
      </h1>

      <br />

      <div className="stats-container">

        <div className="card">
          <h3>
            Employees
          </h3>
          <p>
            {employees}
          </p>
        </div>

        <div className="card">
          <h3>
            Entries
          </h3>
          <p>
            {entries}
          </p>
        </div>

        <div className="card">
          <h3>
            Exits
          </h3>
          <p>
            {exits}
          </p>
        </div>

        <div className="card">
          <h3>
            Inside Campus
          </h3>
          <p>
            {entries - exits}
          </p>
        </div>

      </div>

      <br />

      <div
        className="card"
        style={{
          width: "100%"
        }}
      >

        <h2>
          Recent Activity
        </h2>

        <br />

        <table
          style={{
            width: "100%",
            borderCollapse:
              "collapse"
          }}
        >

          <thead>

            <tr>

              <th>
                Employee ID
              </th>

              <th>
                Name
              </th>

              <th>
                Access Type
              </th>

              <th>
                Time
              </th>

            </tr>

          </thead>

          <tbody>

            {recentLogs.map(
              (log) => (

                <tr
                  key={log.id}
                >

                  <td>
                    {log.employee_id}
                  </td>

                  <td>
                    {
                      log.employee_name
                    }
                  </td>

                  <td>

                    <span
                      style={{
                        color:
                          log.access_type ===
                          "ENTRY"
                            ? "lightgreen"
                            : "#ff6b6b",
                        fontWeight:
                          "bold"
                      }}
                    >
                      {
                        log.access_type
                      }
                    </span>

                  </td>

                  <td>
                    {new Date(
                      log.timestamp
                    ).toLocaleString()}
                  </td>

                </tr>

              )
            )}

          </tbody>

        </table>

      </div>

    </div>

  );

}

export default Dashboard;