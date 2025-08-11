FROM python:3.11-slim

# Install system dependencies and Playwright in single layer
# hadolint ignore=DL3008
RUN apt-get update && apt-get install --no-install-recommends -y \
    gcc \
    g++ \
    && pip install --no-cache-dir playwright==1.40.0 \
    && playwright install --with-deps chromium \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy requirements first for better Docker caching
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application code
COPY . .

# Create non-root user and set permissions in single layer
RUN useradd --create-home --shell /bin/bash app \
    && chown -R app:app /app
USER app

# Expose port
EXPOSE 8000

# Command to run the application
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000", "--reload"]
