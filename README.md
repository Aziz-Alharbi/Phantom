# Phantom · Nuzul hotel management

A hotel operations application for small and medium-sized properties. Staff can manage room types, bookings, guests and service tasks. The system also supports contractor agreements, financial reporting and Stripe subscriptions.

## Explore the implementation

| Area | Start here |
| --- | --- |
| Reservations and availability | [Booking service](Back-end/Nuzul/src/main/java/com/example/nuzul/Service/BookingService.java) and [tests](Back-end/Nuzul/src/test/java/com/example/nuzul/Service/BookingServiceTest.java) |
| Staff interface | [React components](Front-end/Nuzul-react/src/components) and [client services](Front-end/Nuzul-react/src/services) |
| API examples | [Postman collection](Nuzul_API_Tests.postman_collection.json) |

The React and TypeScript client runs on Vite. During development Vite proxies `/api/v1` to Spring Boot on port 8080. The backend persists data in MySQL. Stripe and email require separate credentials.

## Run locally

Use JDK 17 or newer, Maven 3.9, MySQL 8 and Node 20.19 or newer. Create an empty database named `nuzul` and a dedicated local user with schema privileges. Hibernate updates the schema at startup.

In the backend shell, set `SPRING_DATASOURCE_USERNAME`, `SPRING_DATASOURCE_PASSWORD`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `MAIL_USERNAME` and `MAIL_PASSWORD`. Use sandbox credentials. Keep them outside Git. Override `SPRING_DATASOURCE_URL` if MySQL is not on localhost:3306.

```sh
cd Back-end/Nuzul
mvn spring-boot:run
```

Admin provisioning is off by default. For a fresh local installation only, set both `NUZUL_ADMIN_EMAIL` and `NUZUL_ADMIN_PASSWORD` (12+ characters) before first boot. Unset both afterward. This does not rotate existing accounts. Review any previously seeded administrator before deployment.

In a second shell from the repository root:

```sh
cd Front-end/Nuzul-react
npm ci --legacy-peer-deps
npm run dev
```

Open http://localhost:5173. The install flag accommodates the React 19 peer range mismatch in the existing calendar package. Check calendar interactions when upgrading it.

## Verify changes

- Backend, from `Back-end/Nuzul`: `mvn -Dtest='*ServiceTest' test` runs isolated service tests. For `mvn clean test`, use a disposable MySQL database and the environment above.
- Frontend, from `Front-end/Nuzul-react`: `npm test -- --run` covers rooms, tasks, contracts and booking services. Run `npm run build` for TypeScript checks and a production bundle.
- Payment callbacks and email delivery require separate sandbox verification.

### Stripe sandbox configuration

Set `STRIPE_PRICE_STARTER` and `STRIPE_PRICE_PROFESSIONAL` to recurring test price IDs from the same Stripe sandbox as your key. The repository contains placeholders. Do not mix test and live credentials.

Run `mvn -Dtest=StripeNotificationTest test` from the backend directory for signed local fixtures. These tests check signature rejection, unpaid checkout and duplicate delivery. They do not contact Stripe or send email.
