#!/bin/bash

# Keycloak React Demo Setup Script
set -e

echo "🚀 Setting up Keycloak React Demo..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo -e "${RED}❌ Docker is not running. Please start Docker and try again.${NC}"
    exit 1
fi

# Check if Docker Compose is available
if ! command -v docker-compose &> /dev/null; then
    echo -e "${RED}❌ Docker Compose is not installed. Please install Docker Compose and try again.${NC}"
    exit 1
fi

# Check if Node.js is available
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js is not installed. Please install Node.js 18+ and try again.${NC}"
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo -e "${RED}❌ Node.js version 18+ is required. Current version: $(node -v)${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Prerequisites check passed${NC}"

# Install dependencies
echo -e "${BLUE}📦 Installing dependencies...${NC}"
npm install

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Failed to install dependencies${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Dependencies installed${NC}"

# Start Keycloak services
echo -e "${BLUE}🔐 Starting Keycloak services...${NC}"
docker-compose up -d postgres keycloak

# Wait for services to be ready
echo -e "${YELLOW}⏳ Waiting for services to start...${NC}"
sleep 30

# Check if Keycloak is ready
echo -e "${BLUE}🔍 Checking Keycloak health...${NC}"
for i in {1..12}; do
    if curl -f http://localhost:8080/health/ready > /dev/null 2>&1; then
        echo -e "${GREEN}✅ Keycloak is ready!${NC}"
        break
    else
        if [ $i -eq 12 ]; then
            echo -e "${RED}❌ Keycloak failed to start. Check logs with: docker-compose logs keycloak${NC}"
            exit 1
        fi
        echo -e "${YELLOW}⏳ Waiting for Keycloak... (attempt $i/12)${NC}"
        sleep 10
    fi
done

echo ""
echo -e "${GREEN}🎉 Setup completed successfully!${NC}"
echo ""
echo -e "${BLUE}📋 Next steps:${NC}"
echo -e "1. Start the React development server:"
echo -e "   ${YELLOW}npm run dev${NC}"
echo ""
echo -e "2. Open your browser and navigate to:"
echo -e "   ${YELLOW}http://localhost:3000${NC}"
echo ""
echo -e "3. Login with demo credentials:"
echo -e "   ${YELLOW}Admin:${NC} admin / admin123"
echo -e "   ${YELLOW}Sales:${NC} sales / sales123"
echo -e "   ${YELLOW}HR:${NC} hr / hr123"
echo ""
echo -e "4. Access Keycloak Admin Console:"
echo -e "   ${YELLOW}http://localhost:8080/admin${NC}"
echo -e "   ${YELLOW}Username:${NC} admin"
echo -e "   ${YELLOW}Password:${NC} admin"
echo ""
echo -e "${GREEN}Happy coding! 🚀${NC}"
