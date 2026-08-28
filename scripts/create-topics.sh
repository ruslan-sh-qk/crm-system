#!/bin/sh
# scripts/create-topics.sh
set -e

TOPICS="
user.created:3:1
user.updated:3:1
"

echo "$TOPICS" | while IFS=: read -r name partitions rf config; do
  [ -z "$name" ] && continue
  cmd="/opt/kafka/bin/kafka-topics.sh --create --topic $name --partitions $partitions --replication-factor $rf --bootstrap-server $KAFKA_BROKERS --if-not-exists"
  [ -n "$config" ] && cmd="$cmd --config $config"
  echo "Creating topic: $name"
  eval "$cmd"
done