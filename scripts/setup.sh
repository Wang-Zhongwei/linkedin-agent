#!/bin/bash

# LinkedIn AI Relationship Manager - Setup Script
# This script sets up the development environment

set -e

echo "🚀 Setting up LinkedIn AI Relationship Manager..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Check if required tools are installed
check_requirements() {
    echo -e "${BLUE}Checking requirements...${NC}"

    # Check Docker
    if ! command -v docker &> /dev/null; then
        echo -e "${RED}❌ Docker is not installed. Please install Docker first.${NC}"
        exit 1
    fi

    # Check Docker Compose
    if ! command -v docker-compose &> /dev/null; then
        echo -e "${RED}❌ Docker Compose is not installed. Please install Docker Compose first.${NC}"
        exit 1
    fi

    # Check Node.js
    if ! command -v node &> /dev/null; then
        echo -e "${YELLOW}⚠️  Node.js is not installed. Dashboard development will require Node.js.${NC}"
    fi

    # Check Python
    if ! command -v python3 &> /dev/null; then
        echo -e "${YELLOW}⚠️  Python 3 is not installed. Backend development will require Python 3.${NC}"
    fi

    echo -e "${GREEN}✅ Basic requirements check completed${NC}"
}

# Setup backend environment
setup_backend() {
    echo -e "${BLUE}Setting up backend...${NC}"

    cd backend

    # Copy environment file if it doesn't exist
    if [ ! -f ../.env ]; then
        cp ../.env.example ../.env
        echo -e "${GREEN}✅ Created .env file${NC}"
        echo -e "${YELLOW}⚠️  Please edit .env with your API keys${NC}"
    else
        echo -e "${GREEN}✅ .env file already exists${NC}"
    fi

    # Install Python dependencies if Python is available
    if command -v python3 &> /dev/null; then
        if command -v pip3 &> /dev/null; then
            echo -e "${BLUE}Installing Python dependencies...${NC}"
            pip3 install -r requirements.txt
            echo -e "${GREEN}✅ Python dependencies installed${NC}"
        else
            echo -e "${YELLOW}⚠️  pip3 not found, skipping Python dependency installation${NC}"
        fi
    fi

    cd ..
}

# Setup dashboard
setup_dashboard() {
    echo -e "${BLUE}Setting up dashboard...${NC}"

    cd dashboard

    # Install Node.js dependencies if Node.js is available
    if command -v npm &> /dev/null; then
        echo -e "${BLUE}Installing Node.js dependencies...${NC}"
        npm install
        echo -e "${GREEN}✅ Node.js dependencies installed${NC}"
    else
        echo -e "${YELLOW}⚠️  npm not found, skipping Node.js dependency installation${NC}"
    fi

    cd ..
}

# Setup Chrome extension
setup_extension() {
    echo -e "${BLUE}Setting up Chrome extension...${NC}"

    # Create placeholder icons if they don't exist
    mkdir -p extension/public/icons

    # The extension is ready to load as an unpacked extension
    echo -e "${GREEN}✅ Chrome extension is ready${NC}"
    echo -e "${BLUE}To install the extension:${NC}"
    echo -e "  1. Open Chrome and go to chrome://extensions/"
    echo -e "  2. Enable 'Developer mode' in the top right"
    echo -e "  3. Click 'Load unpacked' and select the 'extension' folder"
}

# Create Docker networks if needed
setup_docker() {
    echo -e "${BLUE}Setting up Docker environment...${NC}"

    # Create custom network if it doesn't exist
    docker network create linkedin-agent-network 2>/dev/null || echo -e "${YELLOW}⚠️  Docker network already exists or couldn't be created${NC}"

    echo -e "${GREEN}✅ Docker setup completed${NC}"
}

# Main setup function
main() {
    echo -e "${GREEN}LinkedIn AI Relationship Manager Setup${NC}"
    echo "======================================="

    check_requirements
    setup_backend
    setup_dashboard
    setup_extension
    setup_docker

    echo ""
    echo -e "${GREEN}🎉 Setup completed successfully!${NC}"
    echo ""
    echo -e "${BLUE}Next steps:${NC}"
    echo -e "  1. Edit ${YELLOW}.env${NC} with your API keys"
    echo -e "  2. Run ${YELLOW}make dev${NC} to start the development environment"
    echo -e "  3. Install the Chrome extension following the instructions above"
    echo ""
    echo -e "${BLUE}Useful commands:${NC}"
    echo -e "  ${YELLOW}make help${NC}     - Show all available commands"
    echo -e "  ${YELLOW}make dev${NC}      - Start development environment"
    echo -e "  ${YELLOW}make stop${NC}     - Stop all services"
    echo -e "  ${YELLOW}make logs${NC}     - View service logs"
    echo ""
}

# Run main function
main "$@"
