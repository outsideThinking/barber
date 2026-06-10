# Royal Cut Barber MERN Website

Component-based MERN conversion of the provided Royal Cut Barber HTML website.

## Run locally

```bash
npm run install-all
npm run dev
```

Client: `http://localhost:5173`

Server: `http://localhost:5000`

## Structure

- `client/src/data/data.js` contains all website content and options.
- `client/src/components` contains one React component per website section.
- `server/index.js` provides small Express endpoints for appointments, contact messages, newsletter signups, services, and plans.

The app works without MongoDB by keeping submissions in memory. If `MONGO_URI` is added, the server will connect to MongoDB through Mongoose.
