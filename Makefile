# LinkedIn AI Relationship Manager - Development Commands

.PHONY: help install install-dev dev prod clean test lint format fix docstrings pre-commit-install pre-commit-run

# Default target
help:
	@echo "LinkedIn AI Relationship Manager - Available Commands:"
	@echo ""
	@echo "  install          - Install all dependencies"
	@echo "  install-dev      - Install development dependencies"
	@echo "  dev              - Start development environment"
	@echo "  prod             - Start production environment"
	@echo "  stop             - Stop all services"
	@echo "  clean            - Clean up containers and volumes"
	@echo "  test             - Run all tests"
	@echo "  lint             - Run linting for all components"
	@echo "  format           - Format and auto-fix code issues"
	@echo "  fix              - Comprehensive auto-fix (format + pre-commit)"
	@echo "  docstrings       - Add basic docstrings to Python files"
	@echo "  pre-commit-install - Install pre-commit hooks"
	@echo "  pre-commit-run   - Run pre-commit on all files"
	@echo "  logs             - View logs from all services"
	@echo "  db-reset         - Reset database (development only)"
	@echo ""

# Install dependencies
install:
	@echo "Installing backend dependencies..."
	cd backend && pip install -r requirements.txt
	@echo "Installing dashboard dependencies..."
	cd dashboard && npm install
	@echo "Dependencies installed successfully!"

# Install development dependencies
install-dev:
	@echo "Installing development dependencies..."
	pip install -r requirements-dev.txt
	@echo "Development dependencies installed successfully!"

# Development environment
dev:
	@echo "Starting development environment..."
	docker-compose -f docker/docker-compose.dev.yml up --build

# Production environment
prod:
	@echo "Starting production environment..."
	@echo "Make sure to set environment variables in .env file"
	docker-compose -f docker/docker-compose.prod.yml up -d --build

# Stop services
stop:
	@echo "Stopping development services..."
	docker-compose -f docker/docker-compose.dev.yml down
	@echo "Stopping production services..."
	docker-compose -f docker/docker-compose.prod.yml down

# Clean up
clean:
	@echo "Cleaning up containers, networks, and volumes..."
	docker-compose -f docker/docker-compose.dev.yml down -v --remove-orphans
	docker-compose -f docker/docker-compose.prod.yml down -v --remove-orphans
	docker system prune -f
	@echo "Cleanup completed!"

# Run tests
test:
	@echo "Running backend tests..."
	cd backend && python -m pytest
	@echo "Running dashboard tests..."
	cd dashboard && npm test -- --watchAll=false
	@echo "All tests completed!"

# Run linting
lint:
	@echo "Linting backend code..."
	pre-commit run flake8 --all-files
	@echo "Linting dashboard code..."
	cd dashboard && npm run lint
	@echo "Linting completed!"

# Format code
format:
	@echo "Auto-fixing backend code..."
	autoflake --in-place --remove-all-unused-imports --remove-unused-variables --recursive backend/
	pyupgrade --py39-plus backend/**/*.py || true
	docformatter --in-place --wrap-summaries=88 --wrap-descriptions=88 backend/**/*.py || true
	black backend/
	isort backend/
	@echo "Formatting dashboard code..."
	cd dashboard && npx prettier --write "src/**/*.{js,jsx,ts,tsx,json,css,md}"
	@echo "Code formatting completed!"

# Auto-fix code issues
fix: format
	@echo "Adding missing docstrings..."
	python scripts/add_docstrings.py
	@echo "Running comprehensive auto-fixes..."
	pre-commit run --all-files || echo "Some issues may need manual attention"
	@echo "Auto-fix completed!"

# Add docstrings to Python files
docstrings:
	@echo "Adding basic docstrings to Python files..."
	python scripts/add_docstrings.py
	@echo "Docstrings added!"

# Install pre-commit hooks
pre-commit-install: install-dev
	@echo "Installing pre-commit hooks..."
	pre-commit install
	@echo "Pre-commit hooks installed successfully!"

# Run pre-commit on all files
pre-commit-run:
	@echo "Running pre-commit on all files..."
	pre-commit run --all-files
	@echo "Pre-commit checks completed!"

# View logs
logs:
	@echo "Viewing logs from development environment..."
	docker-compose -f docker/docker-compose.dev.yml logs -f

# Database reset (development only)
db-reset:
	@echo "Resetting development database..."
	docker-compose -f docker/docker-compose.dev.yml down postgres
	docker volume rm linkedin-agent_postgres_dev_data
	docker-compose -f docker/docker-compose.dev.yml up postgres -d
	@echo "Database reset completed!"

# Extension development
ext-dev:
	@echo "Chrome extension is ready for development!"
	@echo "1. Open Chrome and go to chrome://extensions/"
	@echo "2. Enable 'Developer mode'"
	@echo "3. Click 'Load unpacked' and select the 'extension' folder"
	@echo "4. The extension will be installed and ready for testing"

# Setup development environment
setup: install
	@echo "Setting up development environment..."
	cp .env.example .env
	@echo "Please edit .env file with your API keys and settings"
	@echo "Then run 'make dev' to start the development environment"
