# Deployment Guide

## Local Development

### Quick Start (Windows)
```bash
# Double-click start_server.bat
# OR
.\start_server.bat
```

### Quick Start (Linux/Mac)
```bash
# Create and activate virtual environment
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run server
python main.py
```

### Verify Installation
```bash
# Test API
python test_api.py

# Check health
curl http://localhost:8000/health
```

## Production Deployment

### Option 1: Docker Deployment

**Create Dockerfile:**
```dockerfile
FROM python:3.9-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

**Build and Run:**
```bash
docker build -t combinatorial-optimization-api .
docker run -p 8000:8000 combinatorial-optimization-api
```

**Docker Compose:**
```yaml
version: '3.8'
services:
  api:
    build: .
    ports:
      - "8000:8000"
    environment:
      - HOST=0.0.0.0
      - PORT=8000
    restart: unless-stopped
```

### Option 2: Linux Server (Ubuntu)

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Python and pip
sudo apt install python3 python3-pip python3-venv -y

# Clone/copy your code
cd /opt
sudo mkdir combinatorial-api
cd combinatorial-api

# Setup virtual environment
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create systemd service
sudo nano /etc/systemd/system/combinatorial-api.service
```

**Service File:**
```ini
[Unit]
Description=Combinatorial Optimization API
After=network.target

[Service]
Type=simple
User=www-data
WorkingDirectory=/opt/combinatorial-api
Environment="PATH=/opt/combinatorial-api/venv/bin"
ExecStart=/opt/combinatorial-api/venv/bin/uvicorn main:app --host 0.0.0.0 --port 8000
Restart=always

[Install]
WantedBy=multi-user.target
```

**Enable and Start:**
```bash
sudo systemctl daemon-reload
sudo systemctl enable combinatorial-api
sudo systemctl start combinatorial-api
sudo systemctl status combinatorial-api
```

### Option 3: Cloud Platforms

#### AWS (EC2)
1. Launch Ubuntu EC2 instance
2. Follow Linux server setup
3. Configure security group (port 8000)
4. Setup Nginx reverse proxy
5. Configure SSL with Let's Encrypt

#### Google Cloud Platform
```bash
# Using Cloud Run
gcloud run deploy combinatorial-api \
  --source . \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

#### Azure
```bash
# Using Azure Container Instances
az container create \
  --resource-group myResourceGroup \
  --name combinatorial-api \
  --image mycontainerregistry.azurecr.io/api:latest \
  --dns-name-label combinatorial-api \
  --ports 8000
```

#### Heroku
```bash
# Create Procfile
echo "web: uvicorn main:app --host 0.0.0.0 --port \$PORT" > Procfile

# Deploy
heroku create my-combinatorial-api
git push heroku main
```

### Option 4: Nginx Reverse Proxy

**Nginx Configuration:**
```nginx
server {
    listen 80;
    server_name api.yourdomain.com;

    location / {
        proxy_pass http://localhost:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

**SSL with Let's Encrypt:**
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d api.yourdomain.com
```

## Configuration for Production

### Update config.py:
```python
# Production settings
HOST = "0.0.0.0"
PORT = 8000
RELOAD = False  # Disable auto-reload

# Restrict CORS
CORS_ORIGINS = [
    "https://yourdomain.com",
    "https://www.yourdomain.com"
]

# Adjust limits
MAX_EXECUTION_TIME = 60
MAX_MEMORY_MB = 1024
```

### Environment Variables:
```bash
export API_HOST="0.0.0.0"
export API_PORT="8000"
export CORS_ORIGINS='["https://yourdomain.com"]'
```

## Performance Optimization

### 1. Use Gunicorn
```bash
pip install gunicorn

# Run with workers
gunicorn main:app \
  --workers 4 \
  --worker-class uvicorn.workers.UvicornWorker \
  --bind 0.0.0.0:8000 \
  --timeout 120
```

### 2. Add Caching
```python
from functools import lru_cache

@lru_cache(maxsize=1000)
def solve_cached(problem_hash):
    # Cache solutions
    pass
```

### 3. Rate Limiting
```bash
pip install slowapi

# Add to main.py
from slowapi import Limiter
limiter = Limiter(key_func=get_remote_address)
app.state.limiter = limiter
```

### 4. Database for Results
Store results in PostgreSQL/MongoDB for:
- Historical analysis
- Result caching
- User tracking
- Performance monitoring

## Monitoring

### 1. Logging
```python
import logging

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    handlers=[
        logging.FileHandler('api.log'),
        logging.StreamHandler()
    ]
)
```

### 2. Health Checks
```bash
# Cron job for health monitoring
*/5 * * * * curl -f http://localhost:8000/health || systemctl restart combinatorial-api
```

### 3. Prometheus Metrics
```bash
pip install prometheus-fastapi-instrumentator

# Add to main.py
from prometheus_fastapi_instrumentator import Instrumentator
Instrumentator().instrument(app).expose(app)
```

### 4. Error Tracking
```bash
pip install sentry-sdk

# Add to main.py
import sentry_sdk
sentry_sdk.init(dsn="your-sentry-dsn")
```

## Security

### 1. API Key Authentication
```python
from fastapi.security import APIKeyHeader
api_key_header = APIKeyHeader(name="X-API-Key")

@app.get("/protected")
async def protected(api_key: str = Depends(api_key_header)):
    if api_key != "your-secret-key":
        raise HTTPException(403)
```

### 2. Rate Limiting
```python
from slowapi import Limiter

limiter = Limiter(key_func=get_remote_address)

@app.post("/api/tsp/solve")
@limiter.limit("10/minute")
async def solve_tsp(request: Request):
    pass
```

### 3. Input Validation
- Already handled by Pydantic
- Add custom validators
- Sanitize user input
- Limit request size

### 4. HTTPS Only
```python
from fastapi.middleware.httpsredirect import HTTPSRedirectMiddleware
app.add_middleware(HTTPSRedirectMiddleware)
```

## Scaling

### Horizontal Scaling
```yaml
# Kubernetes deployment
apiVersion: apps/v1
kind: Deployment
metadata:
  name: combinatorial-api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: combinatorial-api
  template:
    metadata:
      labels:
        app: combinatorial-api
    spec:
      containers:
      - name: api
        image: combinatorial-api:latest
        ports:
        - containerPort: 8000
```

### Load Balancing
- Nginx upstream
- AWS ELB
- HAProxy
- Cloud load balancers

### Caching Layer
- Redis for results
- CDN for static content
- Database query cache

## Backup & Recovery

### 1. Code Backup
```bash
# Git repository
git init
git remote add origin your-repo-url
git push origin main
```

### 2. Database Backup
```bash
# PostgreSQL
pg_dump dbname > backup.sql

# MongoDB
mongodump --db dbname
```

### 3. Configuration Backup
```bash
# Backup config files
tar -czf config-backup.tar.gz config.py .env
```

## Testing in Production

### 1. Smoke Tests
```bash
curl http://your-domain.com/health
curl http://your-domain.com/api/tsp/algorithms
```

### 2. Load Testing
```bash
pip install locust

# Create locustfile.py
locust -f locustfile.py --host=http://your-domain.com
```

### 3. Integration Tests
```bash
pytest tests/integration/
```

## Troubleshooting

### Server Won't Start
```bash
# Check logs
journalctl -u combinatorial-api -n 50

# Check port
sudo netstat -tulpn | grep 8000

# Check permissions
ls -la /opt/combinatorial-api
```

### High Memory Usage
```bash
# Monitor memory
top -p $(pgrep -f uvicorn)

# Reduce limits in config.py
# Add memory limits in Docker
```

### Slow Performance
```bash
# Profile code
python -m cProfile main.py

# Monitor with htop
htop

# Check database queries
# Add caching
```

## Maintenance

### Updates
```bash
# Update dependencies
pip install --upgrade -r requirements.txt

# Test updates
python test_api.py

# Restart service
sudo systemctl restart combinatorial-api
```

### Logs Rotation
```bash
# Configure logrotate
sudo nano /etc/logrotate.d/combinatorial-api
```

```
/opt/combinatorial-api/logs/*.log {
    daily
    rotate 14
    compress
    delaycompress
    notifempty
    create 0644 www-data www-data
}
```

## Cost Optimization

### 1. Auto-scaling
- Scale based on CPU usage
- Use spot instances (AWS)
- Serverless for low traffic

### 2. Caching
- Reduce computation
- Cache common queries
- Use CDN

### 3. Resource Limits
- Set memory limits
- Timeout long requests
- Queue heavy computations

## Checklist

### Pre-deployment
- [ ] Update config.py for production
- [ ] Set RELOAD=False
- [ ] Configure CORS properly
- [ ] Add authentication
- [ ] Enable HTTPS
- [ ] Set up logging
- [ ] Add monitoring
- [ ] Configure backups
- [ ] Test all endpoints
- [ ] Load test

### Post-deployment
- [ ] Verify health endpoint
- [ ] Test sample requests
- [ ] Check logs
- [ ] Monitor performance
- [ ] Set up alerts
- [ ] Document API URL
- [ ] Update frontend config
- [ ] Notify team

## Support

For issues:
1. Check logs
2. Review documentation
3. Test locally
4. Check GitHub issues
5. Contact development team

