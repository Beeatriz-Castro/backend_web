## Local Development Database

To quickly set up a local PostgreSQL database for development, run the following Docker command in your terminal:

```
docker run -p 5432:5432 --name nordtf-db --env POSTGRES_USER=root --env POSTGRES_PASSWORD=root --env POSTGRES_DB=dev_db -v nordtf-db:/var/lib/postgresql/data/ -d postgres:17
```

- This will start a PostgreSQL 17 container named `nordtf-db`.
- The database will be accessible on port 5432.
- Default credentials:
  - **User:** root
  - **Password:** root
  - **Database:** dev_db
- Data will persist in a Docker volume named `nordtf-db`.

To stop the database:
```
docker stop nordtf-db
```

To remove the container:
```
docker rm nordtf-db
```
