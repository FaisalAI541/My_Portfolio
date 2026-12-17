export const person = {
  name: "Faisal Ahmad",
  email: "faisalahmad4179@gmail.com",
  phone: "+91 9028315991",
  upi: "faisalahmad4179-1@okicici",
  github: "https://github.com/FaisalAI541",
  linkedin: "https://www.linkedin.com/in/faisal-ahmad-b07850206/",
  x: "https://x.com/FaisalAI541",
};
export const pdf = "/resume/Faisal_Java_New_Updated.pdf";
export const projects = [
  {
    slug: "urbanfix",
    title: "UrbanFix",
    repo: "Urban_Fix",
    category: "Full Stack",
    field: "Civic technology",
    summary:
      "A shared record for residents and municipal teams to report, verify and resolve infrastructure issues.",
    tech: "Java 21 · Spring Boot · React · TypeScript · PostGIS",
    flow: [
      "React map",
      "Issue controller",
      "Issue service",
      "PostgreSQL + PostGIS",
    ],
    sections: [
      [
        "One street, several reports",
        "Two residents may describe the same pothole with different street names. UrbanFix uses coordinates to surface nearby reports. Residents can upvote an existing issue, add context in comments or submit a new report with photos.",
      ],
      [
        "From report to resolution",
        "Department administrators review their queue, verify or reject reports, assign field staff and upload evidence of repairs. A status history lets residents follow an issue from open through verification and work in progress to resolution.",
      ],
      [
        "Backend and API",
        "The React client calls a Java 21 modular monolith built with Spring Boot 3.4.3. Controllers under /api/v1/issues handle resident requests. A separate /api/v1/admin/issues surface handles staff actions. Services coordinate persistence, notifications and audit records.",
      ],
      [
        "Spatial data and duplicate detection",
        "Flyway migrations define issues, categories, departments and related image and history records. A GiST index covers issue locations. The nearby query casts coordinates to geography and uses ST_DWithin with a radius in metres. Distance narrows the search, but two problems on the same street can still be distinct.",
      ],
      [
        "Identity and access",
        "Spring Security processes JWTs. The authentication module also verifies Google tokens. Role checks separate resident actions, department work and platform administration. Department scope matters even after a user passes the role check. Recharts dashboards and a separate Python analytics script help explore issue trends.",
      ],
      [
        "Caching and traffic limits",
        "Spring caches categories, departments and public statistics through Redis or a local map. Bucket4j tracks separate IP-based limits for OTP, authentication and write requests. These buckets live in process, so replicas would not share a single limit.",
      ],
      [
        "Testing and delivery",
        "Service tests exercise voting, authentication and issue handling. Testcontainers supports integration testing, while Vitest covers route protection and page states. Docker Compose defines the frontend, backend, PostGIS, Redis and MinIO. Nginx serves the frontend. The storage layer supports compressed images and S3-compatible storage.",
      ],
      [
        "Next experiments",
        "Compare query plans for geography casts and expression indexes on a dense set of reports. Test shared rate limits across replicas before scaling out.",
      ],
    ],
  },
  {
    slug: "bookit",
    title: "BookIt",
    repo: "BookIT",
    category: "Backend",
    field: "Event booking",
    summary:
      "An event API that keeps ticket inventory consistent at creation and restricts changes to administrators.",
    tech: "Java 21 · Spring Boot · Spring Data JPA · PostgreSQL",
    flow: [
      "HTTP request",
      "Spring Security",
      "Event service",
      "JPA → PostgreSQL",
    ],
    sections: [
      [
        "Defining inventory",
        "An organiser sets the capacity of an event. Letting a client also specify the number of available seats could create an inconsistent event before anyone buys a ticket. BookIt derives availability directly from capacity.",
      ],
      [
        "Backend architecture",
        "Spring Boot 4.2.0 routes requests through Spring Security to MVC controllers. Registration and login under /api/auth issue JWTs. GET /api/auth/me reads the signed-in profile. Public visitors can browse events, while creation and deletion require an administrator.",
      ],
      [
        "Event endpoints",
        "GET /api/events lists events. GET /api/events/{id} retrieves one. POST /api/events returns 201 with an EventResponse. DELETE /api/events/{id} returns 204. The example below illustrates the DTOs.",
      ],
      [
        "Persistence and transactions",
        "The events table stores a generated ID, title, description, venue, event date, total and available seats, a decimal price and creation time. A separate user model carries a role. EventService uses read-only transactions for queries and write transactions for creation and deletion through Spring Data JPA.",
      ],
      [
        "Validation and failures",
        "Bean Validation requires a title, venue, future date, at least one seat and a non-negative price. The service raises a 404 for a missing event on retrieval or deletion. A transaction alone cannot prevent competing buyers from taking the last seat.",
      ],
      [
        "Infrastructure and tests",
        "Maven builds the Java backend. Compose provides PostgreSQL 16 and Redis 7. MockMvc tests cover duplicate registration, login failures, bearer tokens, public reads and administrator permissions. JWT unit tests check expiry and mismatched users.",
      ],
      [
        "Beyond event management",
        "Inventory is a count today. Individual reservations, expiring holds, Redis caching and Kafka are future work. A useful next test would race two requests for the last seat and assert that exactly one succeeds.",
      ],
    ],
  },
];
export function payment(value: string) {
  if (!/^\d{1,9}(\.\d{1,2})?$/.test(value) || Number(value) <= 0) return "";
  return (
    "upi://pay?pa=" +
    encodeURIComponent(person.upi) +
    "&pn=" +
    encodeURIComponent(person.name) +
    "&am=" +
    Number(value).toFixed(2) +
    "&cu=INR"
  );
}
