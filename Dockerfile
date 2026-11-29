# =============================================================================
#  Stage 1 — Build .NET API (using Ubuntu 24.04 to bypass MCR registry errors)
# =============================================================================
FROM ubuntu:24.04 AS dotnet-build
ENV DEBIAN_FRONTEND=noninteractive
RUN apt-get update && apt-get install -y dotnet-sdk-8.0

WORKDIR /src
COPY Girraffic.Api/Girraffic.Api.csproj Girraffic.Api/
RUN dotnet restore Girraffic.Api/Girraffic.Api.csproj
COPY Girraffic.Api/ Girraffic.Api/
RUN dotnet publish Girraffic.Api/Girraffic.Api.csproj -c Release -o /app/publish --no-restore

# =============================================================================
#  Stage 2 — Build Next.js Frontend
# =============================================================================
FROM node:20-alpine AS next-build
WORKDIR /src
COPY app/web/package*.json ./app/web/
RUN cd app/web && npm ci
COPY app/web/ ./app/web/
# Run Next build with empty public API URL so fetches are relative
RUN cd app/web && NEXT_PUBLIC_API_URL="" npm run build

# =============================================================================
#  Stage 3 — Combined Runtime
# =============================================================================
FROM ubuntu:24.04 AS runtime
ENV DEBIAN_FRONTEND=noninteractive
WORKDIR /app

# Install ASP.NET Core 8 runtime, Node.js 20 & curl for healthcheck/startup script
RUN apt-get update && apt-get install -y \
    curl \
    aspnetcore-runtime-8.0 \
 && curl -fsSL https://deb.nodesource.com/setup_20.x | bash - \
 && apt-get install -y nodejs \
 && rm -rf /var/lib/apt/lists/*

# Copy built backend API
COPY --from=dotnet-build /app/publish ./api

# Copy frontend source and built output (next start needs package.json, next build cache, etc.)
COPY --from=next-build /src/app/web ./app/web

# Set up start script
COPY entrypoint.sh ./entrypoint.sh
RUN chmod +x ./entrypoint.sh

# Railway passes PORT at container start
EXPOSE 8080

ENTRYPOINT ["/app/entrypoint.sh"]
