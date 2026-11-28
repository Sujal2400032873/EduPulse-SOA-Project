# Stage 1: Build stage using Maven with Eclipse Temurin Java 21
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /app

# Copy Maven project definition
COPY pom.xml .

# Copy application source code
COPY src ./src

# Build the Spring Boot application skipping test execution
RUN mvn clean package -DskipTests

# Stage 2: Lightweight runtime stage using Eclipse Temurin Java 21 JRE
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app

# Copy the generated executable Spring Boot JAR from the build stage
COPY --from=build /app/target/*.jar app.jar

# JVM memory and GC optimization to prevent OOM
ENV JAVA_OPTS="-Xms128m -Xmx220m -XX:+UseG1GC -XX:MaxGCPauseMillis=100 -XX:+ExitOnOutOfMemoryError"

# Expose Attendance Service port configured in application.properties (server.port=8083)
EXPOSE 8083

# Start the Spring Boot application using java with JAVA_OPTS
ENTRYPOINT ["sh", "-c", "java $JAVA_OPTS -jar app.jar"]
