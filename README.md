# ExpressSimple

## MongoDB setup

The server connects to MongoDB before it starts listening. Copy `.env.example` to
`.env.local`, replace `<db_password>` with the MongoDB user's password, and run
`npm start`. URL-encode any special characters in the password.

The connection string selects the `mongodb-s` database. `.env.local` takes
precedence over `.env` and is ignored by Git; keep database credentials there,
not in source control. Ensure the MongoDB Atlas cluster allows connections from
your network.
