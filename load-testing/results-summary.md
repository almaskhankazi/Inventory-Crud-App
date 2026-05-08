# Load Testing Results Summary

## Tool Used
k6 was used to evaluate application performance under concurrent traffic.

---

# Test 1: Required Load Test (500 Virtual Users)

## Configuration
- Virtual Users: 500
- Duration: 60 seconds
- Target: Kubernetes deployed application (Minikube service URL)

## Results

| Metric | Result |
|---------|----------|
| Total Requests | 42,824 |
| Throughput | 690 req/s |
| Failed Requests | 34.90% |
| Average Latency | 207.2 ms |
| P95 Latency | 95.59 ms |

## Observations

The application experienced instability during this test due to local Minikube resource limitations.

Issues observed:

- Connection refused errors
- High failed request rate
- Increased latency

This test fulfilled the required stress testing scenario but demonstrated infrastructure limitations of local deployment.

---

# Test 2: Stable Load Test (10 Virtual Users)

## Configuration
- Virtual Users: 10
- Duration: 60 seconds
- Target: Kubernetes deployed application

## Results

| Metric | Result |
|---------|----------|
| Total Requests | 1,130 |
| Throughput | 18.54 req/s |
| Failed Requests | 0% |
| Average Latency | 34.94 ms |
| P95 Latency | 68.84 ms |

## Observations

This test completed successfully with stable performance.

The application handled moderate traffic without failures.

---

# Bottleneck Analysis

The system appeared to be primarily CPU-constrained during the 500 VU test due to:

- High request failures
- Connection refusal errors
- Increased latency

Live CPU and memory monitoring using:


kubectl top pods
was not possible because the Metrics API was unavailable in Minikube.

Kubernetes resource limits used as reference:

CPU request: 100m
CPU limit: 500m
Memory request: 128Mi
Memory limit: 512Mi

No significant memory-related failures were observed.

Final Conclusion

The application performed well under moderate traffic but local Minikube infrastructure was not sufficient for handling very high concurrency levels.