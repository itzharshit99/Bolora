# Keycloak realm

Files here are mounted at `/opt/keycloak/data/import` in the Keycloak container.

After you create the `invoice-management` realm, clients and roles in the admin console (http://localhost:8180), export it so every developer gets the same setup:

```bash
docker compose exec keycloak /opt/keycloak/bin/kc.sh export \
  --dir /tmp/export --realm invoice-management --users skip
docker compose cp keycloak:/tmp/export/. docker/keycloak/
```

Then add `--import-realm` to the Keycloak `command` in `docker-compose.yml`.
