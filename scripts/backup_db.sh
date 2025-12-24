#!/bin/bash

# Configuration
BACKUP_DIR="./backups"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
FILENAME="marketiq_backup_$TIMESTAMP.sql"
CONTAINER_NAME="marketiq-hub-db-1" # Adjust if your container name differs

# Create backup directory
mkdir -p $BACKUP_DIR

# Perform backup
echo "Backing up database to $BACKUP_DIR/$FILENAME..."
docker-compose exec -T db pg_dump -U postgres marketiq > $BACKUP_DIR/$FILENAME

if [ $? -eq 0 ]; then
  echo "Backup successful!"
else
  echo "Backup failed!"
  exit 1
fi
