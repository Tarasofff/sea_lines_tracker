# RUN

- docker compose up --build

# GENERAL INFO

# ENV:

- Use specific env variable name for each service in SNAKE CASE style. The service user "[SERVICE_NAME]\_USER" must be named as specified in ./src/config/app/app.config.ts enum Services. Or change enum Services for self variables. You can also change auto load services to manual declaration of variables in ./src/config/app/app.config.ts Line:62 and then you won’t have to adhere to strict naming of environment variables
- Use specific ending env variable name of services for auto load services (for more see .env.example):

1. For auth - "SERVICE_NAME" + "\_AUTH_URL"
2. For processing tasks - "SERVICE_NAME" + "\_TASK_URl"
3. For service auth username - "SERVICE_NAME" + "\_USER"
4. For service auth password - "SERVICE_NAME" + "\_PASSWORD"

- Use specific env variable name for docker (read more https://hub.docker.com/_/postgres)

# SERVICES CONTROL

- For disable/enable service:

1.  Open ./src/config/app/app.config.ts
2.  Find enum of services by name: Services.
3.  For disable/enable service just comment/uncomment service name.
4.  After disable/enable don't forget to comment/uncomment out the service and relevant dependencies(depends_on) in docker-compose.yml by path ./docker/docker-compose.yml
