# GU Club

JavaScript desktop application for GU Club, built with Electron.

## Run on this device

```powershell
npm.cmd install
npm.cmd start
```

Manager login:

```text
Username: omar
Password: gu123

Username: mona
Password: gu123

Username: youssef
Password: gu123

Username: salma
Password: gu123
```

## Send to another device

Send these files:

```text
index.html
style.css
renderer.js
main.js
package.json
package-lock.json
```

On the other device, install Node.js first, then open PowerShell in the project folder and run:

```powershell
npm.cmd install
npm.cmd start
```

Do not depend on copying `node_modules` between devices. It can fail if the other device has a different operating system, CPU, or Electron binary.

Edits made inside the app are saved on the same device using Electron browser storage. If you move the project to another device, the original starter data moves with the files, but edits made on the first device do not automatically transfer.

## Court booking

The Bookings tab supports Football, Basketball, Padel, Volleyball, Tennis, and Squash reservations.

```text
Football: 60, 90, or 120 minutes
Basketball: 60 or 90 minutes
Padel: 60 minutes
Volleyball: 60 or 90 minutes
Tennis: 60 or 120 minutes
Squash: 60 minutes
```

Managers can select match date, start time, duration, and court type. The schedule shows available and reserved slots, confirms bookings, and lists upcoming matches.

For a 120-minute booking, the schedule marks only the booked hour slot and the following hour slot as reserved. The previous hour stays visible as available, while the booking form still prevents submitting any overlapping reservation.

## Added management areas

The app now includes in-code starter data and tabs for:

- Building C Weightlifting gym schedule
- Subscriptions and renewals
- Match and tournament management
- Payments and billing management
- Reports and analytics
- Player or team evaluation

Subscriptions support per-session payment, 1 month, 3 months, 6 months, and 1 year periods. Payments can be cash or credit. Members with pending payments cannot book, and teams cannot book if the team payment is pending or any signed team member has a pending payment.

Football, Basketball, Padel, and Volleyball bookings must be linked to a team.
