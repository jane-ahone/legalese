# Use the Debian-based Postgres 18 image
FROM postgres:18-bookworm

# 1. Install build dependencies and pgvector via apt-get
RUN apt-get update && apt-get install -y \
    postgresql-18-pgvector \
    postgresql-server-dev-18 \
    git \
    make \
    gcc \
    && rm -rf /var/lib/apt/lists/*

# 2. Clone and build pg_textsearch from Tiger Data / Timescale
RUN cd /tmp && \
    git clone https://github.com/timescale/pg_textsearch && \
    cd pg_textsearch && \
    make && \
    make install && \
    rm -rf /tmp/pg_textsearch

# 3. Override the default command to preload the pg_textsearch library
# This is required by pg_textsearch before the extension can be created
CMD ["postgres", "-c", "shared_preload_libraries=pg_textsearch"]
    