# Production image for the backend.
#   docker build -t invoice-backend backend
#   docker run -p 8080:8080 -e DB_URL=... -e DB_USERNAME=... -e DB_PASSWORD=... invoice-backend
# Configuration comes only from environment variables; backend/.env is never copied in.

# ---- build stage: compile and package the jar ----
FROM eclipse-temurin:21-jdk AS build
WORKDIR /src

# Download Gradle and dependencies first, so this layer is cached until the build files change.
COPY gradlew settings.gradle.kts build.gradle.kts gradle.properties ./
COPY gradle gradle
RUN ./gradlew --no-daemon dependencies > /dev/null

COPY src src
# Tests already ran in CI (and need Docker, which isn't available here).
RUN ./gradlew --no-daemon bootJar -x test \
 && java -Djarmode=tools -jar build/libs/*-SNAPSHOT.jar extract --layers --launcher --destination /extracted

# ---- runtime stage: JRE only, no build tools or source ----
FROM eclipse-temurin:21-jre
WORKDIR /app
RUN useradd --system --uid 10001 app
USER app

# Layers ordered from least to most frequently changed, so code-only changes push a few KB.
COPY --from=build /extracted/dependencies/ ./
COPY --from=build /extracted/spring-boot-loader/ ./
COPY --from=build /extracted/snapshot-dependencies/ ./
COPY --from=build /extracted/application/ ./

EXPOSE 8080
ENV JAVA_TOOL_OPTIONS="-XX:MaxRAMPercentage=75 -XX:+ExitOnOutOfMemoryError"
ENTRYPOINT ["java", "org.springframework.boot.loader.launch.JarLauncher"]
