import React, { useEffect, useState } from "react";
import { getJobs, applyJob } from "../services/api";

function JobList() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    getJobs().then(res => setJobs(res.data));
  }, []);

  const apply = (jobId) => {
    applyJob({ userId: 1, jobId })
      .then(() => alert("Applied successfully"))
      .catch(() => alert("Apply failed"));
  };

  return (
    <div>
      <h2>Available Jobs</h2>
      {jobs.map(job => (
        <div key={job.id} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
          <h4>{job.title}</h4>
          <p>{job.company} - {job.location}</p>
          <button onClick={() => apply(job.id)}>Apply</button>
        </div>
      ))}
    </div>
  );
}

export default JobList;
